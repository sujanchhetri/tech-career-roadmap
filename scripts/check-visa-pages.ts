/**
 * Monthly visa page watcher.
 *
 * Visits each official page in visa-watch/pages.json, extracts its readable
 * text, and compares it with the snapshot saved last time in
 * visa-watch/snapshots/. Writes updated snapshots and a Markdown report to
 * visa-watch/report.md, and sets the GitHub Actions output `changed=true`
 * when there is anything to review.
 *
 * Run: node --experimental-strip-types scripts/check-visa-pages.ts
 */
import { readFile, writeFile, mkdir, appendFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { createHash } from "node:crypto";

interface WatchedPage { id: string; country: string; name: string; url: string }
type Result =
  | { page: WatchedPage; status: "baseline" }
  | { page: WatchedPage; status: "unchanged" }
  | { page: WatchedPage; status: "changed"; added: string[]; removed: string[] }
  | { page: WatchedPage; status: "error"; error: string };

const DIR = "visa-watch";
const SNAP_DIR = `${DIR}/snapshots`;
const MAX_LINES = 12;

/** Lines that change on every visit and would cause false alarms. */
const NOISE = [
  /^(page|last)\s+(last\s+)?(updated|reviewed|modified)/i,
  /cookie/i,
  /^skip to (main )?content/i,
  /^share (this|on)/i,
  /^print (this )?page/i,
  /^back to top/i,
  /copyright|©/i
];

function decodeEntities(s: string): string {
  return s
    .replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"').replace(/&#39;|&apos;|&rsquo;|&lsquo;/g, "'").replace(/&ndash;|&mdash;/g, "-")
    .replace(/&pound;/g, "£").replace(/&euro;/g, "€")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)));
}

/** Turn HTML into stable, readable lines of main content. */
export function extractText(html: string): string[] {
  let body = html;
  const main = html.match(/<main[\s\S]*?<\/main>/i);
  if (main) body = main[0];
  body = body
    .replace(/<(script|style|noscript|svg|nav|header|footer|form|iframe|template)[\s\S]*?<\/\1>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<(br|\/p|\/li|\/h[1-6]|\/tr|\/div|\/section|\/td|\/th|\/dd|\/dt)\b[^>]*>/gi, "\n")
    .replace(/<[^>]+>/g, " ");
  return decodeEntities(body)
    .split("\n")
    .map(l => l.replace(/\s+/g, " ").trim())
    .filter(l => l.length > 2 && !NOISE.some(rx => rx.test(l)));
}

async function fetchPage(url: string): Promise<string> {
  const res = await fetch(url, {
    redirect: "follow",
    signal: AbortSignal.timeout(30_000),
    headers: {
      "User-Agent": "TechPath visa watcher (+https://github.com/sujanchhetri/tech-career-roadmap)",
      "Accept": "text/html,application/xhtml+xml",
      "Accept-Language": "en"
    }
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.text();
}

const hash = (s: string): string => createHash("sha256").update(s).digest("hex").slice(0, 16);

async function checkPage(page: WatchedPage): Promise<Result> {
  const snapPath = `${SNAP_DIR}/${page.id}.txt`;
  let lines: string[];
  try {
    lines = extractText(await fetchPage(page.url));
  } catch (err) {
    return { page, status: "error", error: err instanceof Error ? err.message : String(err) };
  }
  if (lines.length < 5) return { page, status: "error", error: "Page returned almost no text (possibly blocked or rendered by JavaScript)" };

  const text = lines.join("\n") + "\n";
  if (!existsSync(snapPath)) {
    await writeFile(snapPath, text);
    return { page, status: "baseline" };
  }
  const old = await readFile(snapPath, "utf8");
  if (hash(old) === hash(text)) return { page, status: "unchanged" };

  const oldSet = new Set(old.split("\n"));
  const newSet = new Set(lines);
  const added = lines.filter(l => !oldSet.has(l));
  const removed = old.split("\n").filter(l => l && !newSet.has(l));
  await writeFile(snapPath, text);
  if (added.length === 0 && removed.length === 0) return { page, status: "unchanged" };
  return { page, status: "changed", added, removed };
}

function report(results: Result[], date: string): string {
  const changed = results.filter((r): r is Extract<Result, { status: "changed" }> => r.status === "changed");
  const errors = results.filter((r): r is Extract<Result, { status: "error" }> => r.status === "error");
  const baseline = results.filter(r => r.status === "baseline");
  const unchanged = results.filter(r => r.status === "unchanged");
  const clip = (arr: string[]): string =>
    arr.slice(0, MAX_LINES).map(l => `> ${l.length > 220 ? l.slice(0, 220) + "…" : l}`).join("\n") +
    (arr.length > MAX_LINES ? `\n> …and ${arr.length - MAX_LINES} more lines` : "");

  let md = `# Visa page check: ${date}\n\n`;
  md += `**${changed.length} changed** · ${unchanged.length} unchanged · ${errors.length} couldn't check${baseline.length ? ` · ${baseline.length} new baselines` : ""}\n\n`;
  if (changed.length) {
    md += `## Pages that changed\n\nReview each one and update \`src/data/countries.ts\` if the change affects what the site says. Many changes are just wording or layout.\n\n`;
    for (const r of changed) {
      md += `### ${r.page.name}\n${r.page.url}\n\n`;
      if (r.added.length) md += `**Added or reworded (${r.added.length} lines):**\n${clip(r.added)}\n\n`;
      if (r.removed.length) md += `**Removed (${r.removed.length} lines):**\n${clip(r.removed)}\n\n`;
      md += `Full diff: see the commit that updated \`${SNAP_DIR}/${r.page.id}.txt\`.\n\n`;
    }
  }
  if (errors.length) {
    md += `## Couldn't check\n\nThe site may block automated visitors, or the page may have moved. Check these by hand, or update the URL in \`${DIR}/pages.json\`.\n\n`;
    for (const r of errors) md += `- **${r.page.name}**: ${r.error}. ${r.page.url}\n`;
    md += "\n";
  }
  if (baseline.length) md += `## New baselines saved\n\n${baseline.map(r => `- ${r.page.name}`).join("\n")}\n\nThese will be compared next month.\n\n`;
  md += `---\nAfter reviewing, update \`COUNTRIES_UPDATED\` in \`src/data/countries.ts\` and close this issue.\n`;
  return md;
}

async function main(): Promise<void> {
  await mkdir(SNAP_DIR, { recursive: true });
  const pages = JSON.parse(await readFile(`${DIR}/pages.json`, "utf8")) as WatchedPage[];
  const results: Result[] = [];
  for (const page of pages) {
    const r = await checkPage(page);
    console.log(`${r.status.padEnd(9)} ${page.name}${r.status === "error" ? ` (${r.error})` : ""}`);
    results.push(r);
    await new Promise(res => setTimeout(res, 1500)); // be polite to government servers
  }
  const date = new Date().toISOString().slice(0, 10);
  await writeFile(`${DIR}/report.md`, report(results, date));

  const needsReview = results.some(r => r.status === "changed" || r.status === "error");
  if (process.env.GITHUB_OUTPUT) await appendFile(process.env.GITHUB_OUTPUT, `changed=${needsReview}\ndate=${date}\n`);
  console.log(needsReview ? "\nSomething needs review: see visa-watch/report.md" : "\nNo changes.");
}

if (import.meta.url === `file://${process.argv[1]}`) await main();
