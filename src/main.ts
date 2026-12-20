import "./styles.css";
import { CAREERS, CATEGORIES, TRAIT_LABELS } from "./data/careers";
import { COUNTRIES, COUNTRIES_UPDATED } from "./data/countries";
import { QUESTIONS, STAGE_NOTES, LEARN_NOTES } from "./questions";
import { loadEngine, rank, plan, version, type Profile } from "./engine";
import { startTracking, trackRoute, fetchVisits, visitsEnabled } from "./visits";
import type { Answers, Career, CategoryId, Country, LearnStyle, Match, Stage, Trait, WorkStyle } from "./types";

/* ---------- Storage (safe) ---------- */
const store = {
  get<T>(k: string, fallback: T): T {
    try { const v = localStorage.getItem(k); return v === null ? fallback : (JSON.parse(v) as T); } catch { return fallback; }
  },
  set(k: string, v: unknown): void {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage unavailable */ }
  }
};

let answers: Answers = store.get<Answers>("tp:answers", {});
let visitCount: number | null = null;
let matchedOnce = false;

/* ---------- Helpers ---------- */
const app = document.getElementById("app") as HTMLElement;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = (s: unknown): string =>
  String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);
const careerById = (id: string): Career | undefined => CAREERS.find(c => c.id === id);
const countryById = (id: string | undefined): Country | undefined => COUNTRIES.find(c => c.id === id);
const fmt = (n: number): string => n.toLocaleString("en-AU");

function parseHash(): { parts: string[]; params: Record<string, string> } {
  const raw = location.hash.replace(/^#\/?/, "");
  const [path, query] = raw.split("?");
  const params: Record<string, string> = {};
  (query ?? "").split("&").filter(Boolean).forEach(p => {
    const [k, v] = p.split("=");
    params[decodeURIComponent(k)] = decodeURIComponent(v ?? "");
  });
  return { parts: path.split("/").filter(Boolean), params };
}

const go = (hash: string): void => { location.hash = hash; };

function toast(msg: string): void {
  let t = document.querySelector<HTMLDivElement>(".toast");
  if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
  t.textContent = msg;
  t.classList.add("show");
  window.clearTimeout(Number(t.dataset.timer));
  t.dataset.timer = String(window.setTimeout(() => t!.classList.remove("show"), 2200));
}

function formatMonths(m: number): string {
  if (m < 1.5) return "about a month";
  if (m < 18) return `about ${Math.round(m)} months`;
  const y = m / 12;
  return `about ${y < 2.25 ? Math.round(y * 2) / 2 : Math.round(y)} years`;
}

/** Count a number up inside an element. */
function countUp(el: HTMLElement, to: number, ms = 1400, suffix = ""): void {
  if (reduceMotion) { el.textContent = fmt(to) + suffix; return; }
  const start = performance.now();
  const tick = (now: number): void => {
    const t = Math.min(1, (now - start) / ms);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = fmt(Math.round(to * eased)) + suffix;
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

const sleep = (ms: number): Promise<void> => new Promise(r => setTimeout(r, ms));
const stagger = (i: number): string => `style="--i:${i}"`;

/* ---------- Matching ---------- */
function buildProfile(a: Answers): Profile {
  const traits: Partial<Record<Trait, number>> = {};
  const add = (t?: Partial<Record<Trait, number>>): void => {
    Object.entries(t ?? {}).forEach(([k, v]) => { traits[k as Trait] = (traits[k as Trait] ?? 0) + (v ?? 0); });
  };
  const qi = QUESTIONS.find(q => q.id === "interests")!;
  (a.interests ?? []).forEach(v => add(qi.options.find(o => o.v === v)?.traits));
  const qd = QUESTIONS.find(q => q.id === "day")!;
  if (a.day) add(qd.options.find(o => o.v === a.day)?.traits);
  return { traits, code: Number(a.code ?? 2), math: Number(a.math ?? 2), style: (a.style ?? null) as WorkStyle | null };
}

function reasons(m: Match, c: Career, a: Answers): { text: string; warn?: boolean }[] {
  const out: { text: string; warn?: boolean }[] = m.topTraits.slice(0, 2).map(k => ({ text: `You're drawn to ${TRAIT_LABELS[k]}` }));
  if (m.styleFit && a.style) {
    const s = { solo: "deep focused work", team: "working in a team", client: "helping people directly" }[a.style];
    out.push({ text: `Suits your preference for ${s}` });
  }
  if (c.code === 0 && Number(a.code) <= 1) out.push({ text: "Needs little or no coding" });
  else if (m.codeFit && c.code >= 2) out.push({ text: "Matches your appetite for coding" });
  if (!m.mathFit) out.push({ text: "Needs more maths than you'd prefer", warn: true });
  return out.slice(0, 4);
}

function roadmapLink(id: string, a: Answers): string {
  const p: string[] = [];
  if (a.country) p.push(`c=${a.country}`);
  if (a.hours) p.push(`h=${a.hours}`);
  if (a.stage) p.push(`s=${a.stage}`);
  if (a.learn) p.push(`l=${a.learn}`);
  return `#/career/${id}${p.length ? "?" + p.join("&") : ""}`;
}

/* ---------- Shared pieces ---------- */
const aurora = `<div class="aurora" aria-hidden="true"><span></span><span></span><span></span></div>`;

function roadSvg(): string {
  const stops = [
    { x: 46, y: 300, t: "Discover", s: "Take the quiz" },
    { x: 178, y: 214, t: "Learn", s: "Core skills" },
    { x: 300, y: 142, t: "Build", s: "Real projects" },
    { x: 430, y: 52, t: "Get hired", s: "Your first role" }
  ];
  const d = "M46 300 C 120 300, 110 214, 178 214 S 250 142, 300 142 S 380 52, 430 52";
  return `
    <div class="road-card">
      <svg class="road" viewBox="0 0 480 340" role="img" aria-label="A winding road from Discover to Learn, Build and Get hired">
        <defs>
          <linearGradient id="roadGrad" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stop-color="#2ee6cf"/><stop offset=".6" stop-color="#c6f24e"/><stop offset="1" stop-color="#ff7a59"/>
          </linearGradient>
        </defs>
        <path class="track" d="${d}"/>
        <path id="road-path" class="line" d="${d}" style="--len:640"/>
        <path class="dash" d="${d}"/>
        ${stops.map((s, i) => `
          <g class="stop${i === stops.length - 1 ? " last" : ""}" style="--i:${i}">
            <circle class="ring" cx="${s.x}" cy="${s.y}" r="13"/><circle class="core" cx="${s.x}" cy="${s.y}" r="5"/>
            <text x="${s.x + (i === 3 ? -14 : 20)}" y="${s.y + (i === 3 ? 34 : -10)}" text-anchor="${i === 3 ? "end" : "start"}">${s.t}</text>
            <text class="sub" x="${s.x + (i === 3 ? -14 : 20)}" y="${s.y + (i === 3 ? 50 : 6)}" text-anchor="${i === 3 ? "end" : "start"}">${s.s}</text>
          </g>`).join("")}
        <circle class="traveller" r="7">
          <animateMotion dur="7s" begin="2.6s" repeatCount="indefinite" keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines=".45 0 .55 1">
            <mpath href="#road-path"/>
          </animateMotion>
        </circle>
      </svg>
      <span class="float-tag t1">+ Roadmap</span>
      <span class="float-tag t2">21 careers</span>
    </div>`;
}

function countryBox(country: Country): string {
  const isWay = country.id === "remote" || country.id === "other";
  return `
    <div class="card country-box">
      <h3><span>${country.flag}</span> Working in ${esc(country.name)}</h3>
      <p class="muted">${esc(country.demand)}</p>
      <div class="hubs">${country.hubs.map(h => `<span>📍 ${esc(h)}</span>`).join("")}</div>
      <h3>${isWay ? "Ways to work" : "Visa and work routes"}</h3>
      ${country.routes.map((r, i) => `<div class="route"><span class="num">${i + 1}</span><b>${esc(r.n)}</b><span>${esc(r.d)}</span></div>`).join("")}
      <div class="info-grid" style="margin-top:1.25rem">
        <div><h3>Where to find jobs</h3><ul class="tag-list">${country.boards.map(b => `<li>${esc(b)}</li>`).join("")}</ul></div>
        <div><h3>Local tips</h3><ul class="list">${country.tips.map(t => `<li>${esc(t)}</li>`).join("")}</ul></div>
      </div>
      ${country.official.u ? `<a class="official" href="${esc(country.official.u)}" target="_blank" rel="noopener">✅ Check the official source: ${esc(country.official.n)} ↗</a>` : ""}
      <p class="small muted" style="margin-top:.6rem">Last reviewed ${COUNTRIES_UPDATED}. Not migration advice.</p>
    </div>`;
}

/* ---------- Views ---------- */
function viewHome(): string {
  const words = ["Find", "your", "path", "into", "tech."];
  const hasAnswers = !!answers.country;
  const careerChips = CAREERS.map(c => `<a class="chip" href="${roadmapLink(c.id, answers)}">${c.icon} ${esc(c.title)}</a>`).join("");
  const countryChips = COUNTRIES.map(c => `<a class="chip" href="#/countries/${c.id}">${c.flag} ${esc(c.name)}</a>`).join("");
  return `
    <section class="hero">
      ${aurora}<div class="grid-bg" aria-hidden="true"></div>
      <div class="wrap hero-grid">
        <div>
          <span class="chip-live"><span class="pulse"></span>${visitsEnabled ? `<span data-visits>Loading visits…</span>` : "Free · No sign-up · 2 minutes"}</span>
          <h1>${words.map((w, i) => `<span class="word${i >= 2 && i <= 2 ? " hl" : ""}" style="--i:${i}">${w}</span>`).join(" ")}</h1>
          <p class="lead">Answer 9 quick questions. Get matched with tech careers that suit you, a step-by-step roadmap, and job market notes for the country you want to work in.</p>
          <div class="btn-row">
            <a class="btn glow" href="#/quiz/0">Start the quiz →</a>
            ${hasAnswers ? `<a class="btn on-night" href="#/results">My last results</a>` : `<a class="btn on-night" href="#/browse">Browse careers</a>`}
          </div>
          <div class="hero-stats">
            <div><b data-count="${CAREERS.length}">0</b><span>tech careers</span></div>
            <div><b data-count="${COUNTRIES.length}">0</b><span>job markets</span></div>
            <div><b data-count="9">0</b><span>quick questions</span></div>
          </div>
        </div>
        ${roadSvg()}
      </div>
    </section>

    <section class="band">
      <div class="wrap">
        <h2 class="reveal">How it works</h2>
        <p class="muted reveal">No sign-up and no email. Your answers stay in your browser.</p>
        <div class="how">
          <div class="card reveal"><h3>Answer 9 questions</h3><p class="muted">Tap through your interests, how you like to work, and how you feel about coding and maths.</p></div>
          <div class="card reveal"><h3>Get your matches</h3><p class="muted">A Rust engine compiled to WebAssembly scores all ${CAREERS.length} careers and explains why each one fits.</p></div>
          <div class="card reveal"><h3>Follow your roadmap</h3><p class="muted">Four phases with a timeline based on your hours, real projects, certifications, and a checklist that saves your progress.</p></div>
        </div>
      </div>
    </section>

    <section class="band" style="padding-top:0">
      <div class="wrap"><h2 class="reveal">Careers and countries</h2><p class="muted reveal">From developer to designer, security to tech sales, and visa routes for top tech countries.</p></div>
      <div class="marquee"><div class="marquee-track">${careerChips}${careerChips}</div></div>
      <div class="marquee"><div class="marquee-track">${countryChips}${countryChips}</div></div>
    </section>`;
}

function viewQuiz(step: number): string {
  const q = QUESTIONS[step];
  if (!q) { go("#/results"); return ""; }
  const pct = Math.round((step / QUESTIONS.length) * 100);
  const val = answers[q.id];
  const isSel = (v: string): boolean => (q.type === "multi" ? ((val as string[] | undefined) ?? []).includes(v) : val === v);
  const count = q.type === "multi" ? ((val as string[] | undefined) ?? []).length : 0;
  const canNext = q.type === "multi" ? count > 0 : !!val;
  const last = step === QUESTIONS.length - 1;
  return `
    <div class="wrap page"><div class="quiz-shell">
      <div class="progress" role="progressbar" aria-label="Quiz progress" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><div style="width:${Math.max(pct, 3)}%"></div></div>
      <div class="step-meta">
        <span>Question ${step + 1} of ${QUESTIONS.length}</span>
        <span class="step-dots" aria-hidden="true">${QUESTIONS.map((_, i) => `<i class="${i < step ? "done" : i === step ? "now" : ""}"></i>`).join("")}</span>
      </div>
      <section class="question">
        <h2>${esc(q.title)}</h2>
        <p class="sub">${esc(q.sub)}${q.type === "multi" ? `<span class="counter-pill">${count}/${q.max}</span>` : ""}</p>
        <div class="options stagger${q.countries ? " countries" : ""}">
          ${q.options.map((o, i) => `
            <button class="option" type="button" ${stagger(i)} data-action="pick" data-q="${q.id}" data-v="${esc(o.v)}" aria-pressed="${isSel(o.v)}">
              <span class="emo" aria-hidden="true">${o.icon}</span>
              <span><strong>${esc(o.label)}</strong>${o.desc ? `<small>${esc(o.desc)}</small>` : ""}</span>
            </button>`).join("")}
        </div>
        <div class="quiz-nav">
          ${step > 0 ? `<a class="btn ghost" href="#/quiz/${step - 1}">← Back</a>` : `<a class="btn ghost" href="#/">← Home</a>`}
          ${q.type === "multi" || last
            ? `<button class="btn primary" type="button" data-action="next" data-step="${step}" ${canNext ? "" : "disabled"}>${last ? "See my matches →" : "Next →"}</button>`
            : `<span class="muted small">Tap an option to continue</span>`}
        </div>
      </section>
    </div></div>`;
}

function viewMatching(): string {
  return `
    <div class="wrap page"><div class="matching" aria-live="polite">
      <div class="orbit" aria-hidden="true"><span></span><span></span><span></span><b>${CAREERS.length}</b></div>
      <h2>Finding your matches</h2>
      <p class="muted" id="matching-msg"><span>Reading your answers…</span></p>
    </div></div>`;
}

function viewResults(): string {
  if (!answers.interests?.length || !answers.country) { go("#/quiz/0"); return ""; }
  const ranked = rank(CAREERS, buildProfile(answers));
  const top = ranked.slice(0, 3);
  const labels = ["🏆 Best match", "Strong match", "Also worth a look"];
  const country = countryById(answers.country);
  return `
    <div class="wrap page">
      <div class="results-head">
        <div>
          <h1>Your top tech careers</h1>
          <p class="muted" style="margin:0">Based on your answers${country ? `, with notes for ${country.flag} ${esc(country.name)}` : ""}.</p>
        </div>
        <button class="btn secondary" type="button" data-action="restart">↺ Retake</button>
      </div>
      <div class="results-list stagger">
        ${top.map((m, i) => {
          const c = careerById(m.id)!;
          return `
          <article class="card result-card${i === 0 ? " best" : ""}" ${stagger(i * 3)}>
            <span class="icon-tile xl" aria-hidden="true">${c.icon}</span>
            <div>
              <span class="rank-badge">${labels[i]}</span>
              <h2 style="margin:0 0 .3rem">${esc(c.title)}</h2>
              <p class="muted" style="margin:0">${esc(c.blurb)}</p>
              <div class="fit" aria-label="${m.fit}% match"><div class="fit-bar"><i data-fit="${m.fit}"></i></div><b data-count="${m.fit}" data-suffix="%">0%</b></div>
              <ul class="why">${reasons(m, c, answers).map(r => `<li class="${r.warn ? "warn" : ""}">${esc(r.text)}</li>`).join("")}</ul>
              <a class="btn${i === 0 ? " primary" : " secondary"}" href="${roadmapLink(c.id, answers)}">View my roadmap →</a>
            </div>
          </article>`;
        }).join("")}
      </div>
      <h3 class="reveal">More careers to explore</h3>
      <div class="others reveal">
        ${ranked.slice(3, 10).map(m => { const c = careerById(m.id)!; return `<a class="chip" href="${roadmapLink(c.id, answers)}">${c.icon} ${esc(c.title)} <span class="muted small">${m.fit}%</span></a>`; }).join("")}
      </div>
    </div>`;
}

function viewCareer(id: string, params: Record<string, string>): string {
  const c = careerById(id);
  if (!c) return `<div class="wrap page"><h1>Career not found</h1><p><a href="#/browse">Browse all careers</a></p></div>`;
  const hours = Number(params.h ?? answers.hours ?? 10);
  const stage = (params.s ?? answers.stage ?? "changer") as Stage;
  const learn = (params.l ?? answers.learn ?? "mix") as LearnStyle;
  const countryId = params.c ?? answers.country ?? "";
  const country = countryById(countryId);
  const sn = STAGE_NOTES[stage] ?? STAGE_NOTES.changer;
  const p = plan(c.months, hours, stage);
  const when = ([s, e]: [number, number]): string => {
    const sm = Math.max(1, Math.round(s + 0.5)), em = Math.max(sm, Math.round(e));
    return sm === em ? `Month ${sm}` : `Months ${sm}–${em}`;
  };
  const done = store.get<Record<string, boolean>>(`tp:done:${c.id}`, {});
  const totalItems = c.phases.reduce((n, [, items]) => n + items.length, 0);
  const doneCount = Object.keys(done).length;
  const learnText = learn === "degree" ? `${LEARN_NOTES.degree}${c.degrees.join(", ")}.` : LEARN_NOTES[learn];
  const backHref = answers.country ? "#/results" : "#/browse";

  return `
    <section class="career-hero">
      ${aurora}
      <div class="wrap">
        <a class="btn ghost no-print" href="${backHref}">← ${answers.country ? "Back to my matches" : "All careers"}</a>
        <div class="career-title">
          <span class="icon-tile xl" aria-hidden="true">${c.icon}</span>
          <div><h1 style="margin:0 0 .3rem">${esc(c.title)}</h1><p class="muted" style="margin:0">${esc(c.blurb)}</p></div>
        </div>
        <div class="stats stagger">
          <div class="stat" ${stagger(0)}><b>${formatMonths(p.totalMonths)}</b><span>to job-ready at ${hours >= 35 ? "full-time" : hours + " h/week"}</span></div>
          <div class="stat" ${stagger(1)}><b>${["None", "A little", "Some", "Lots"][c.code]}</b><span>coding</span></div>
          <div class="stat" ${stagger(2)}><b>${["Light", "Light", "Moderate", "Heavy"][c.math]}</b><span>maths</span></div>
          <div class="stat" ${stagger(3)}><b>${esc(c.entry[0])}</b><span>typical first job</span></div>
        </div>
        <div class="controls no-print">
          <label>Country <select class="select" data-action="set-param" data-key="c">${COUNTRIES.map(x => `<option value="${x.id}" ${x.id === countryId ? "selected" : ""}>${x.flag} ${esc(x.name)}</option>`).join("")}</select></label>
          <label>Time <select class="select" data-action="set-param" data-key="h">${[5, 10, 20, 35].map(h => `<option value="${h}" ${h === hours ? "selected" : ""}>${h === 35 ? "Full-time" : h + " h/week"}</option>`).join("")}</select></label>
        </div>
      </div>
    </section>

    <div class="wrap page">
      <div class="callout reveal">
        <p><b>${esc(sn.title)}:</b> ${esc(sn.text)}</p>
        <p><b>Your learning route:</b> ${esc(learnText)}</p>
      </div>

      <section class="section">
        <div class="section-head">
          <h2 style="margin:0">Your roadmap</h2>
          <span class="overall" data-overall>${doneCount}/${totalItems} done</span>
        </div>
        <p class="muted small">Tick things off as you go. Progress is saved in this browser.</p>
        <div class="timeline" data-timeline>
          <span class="rail"></span><span class="rail-fill" data-rail></span>
          ${c.phases.map(([title, items], pi) => {
            const n = items.filter((_, ii) => done[`${pi}-${ii}`]).length;
            return `
            <div class="phase card reveal${n === items.length ? " complete" : ""}" data-phase="${pi}">
              <span class="node">${n === items.length ? "✓" : pi + 1}</span>
              <div class="phase-head"><h3 style="margin:0">${esc(title)}</h3><span class="when">${when(p.phases[pi])}</span></div>
              <ul class="checklist">
                ${items.map((it, ii) => `<li><label><input type="checkbox" data-action="tick" data-career="${c.id}" data-key="${pi}-${ii}" ${done[`${pi}-${ii}`] ? "checked" : ""}><span>${esc(it)}</span></label></li>`).join("")}
              </ul>
              <div class="phase-bar"><i style="width:${(n / items.length) * 100}%"></i></div>
            </div>`;
          }).join("")}
        </div>
      </section>

      <section class="section info-grid">
        <div class="card reveal"><h3>📜 Certifications</h3><ul class="list">${c.certs.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>
        <div class="card reveal"><h3>📚 Free and popular resources</h3><ul class="list">${c.resources.map(r => `<li>${r.u ? `<a href="${esc(r.u)}" target="_blank" rel="noopener">${esc(r.n)} ↗</a>` : esc(r.n)}</li>`).join("")}</ul></div>
        <div class="card reveal"><h3>💼 Entry-level job titles to search</h3><ul class="tag-list">${c.entry.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>
        <div class="card reveal"><h3>🔭 Outlook</h3><p class="muted">${esc(c.outlook)}</p></div>
      </section>

      <section class="section">
        <h2>Job market</h2>
        <div class="reveal">${country ? countryBox(country) : `<p class="muted">Pick a country above to see hubs, visa routes and job boards.</p>`}</div>
      </section>

      <div class="btn-row no-print">
        <button class="btn primary" type="button" data-action="share">🔗 Copy link</button>
        <button class="btn secondary" type="button" data-action="print">🖨️ Print or save as PDF</button>
        <button class="btn ghost" type="button" data-action="reset-progress" data-career="${c.id}">Reset progress</button>
      </div>
    </div>`;
}

function viewBrowse(params: Record<string, string>): string {
  const cat = (params.cat ?? "all") as CategoryId | "all";
  const list = cat === "all" ? CAREERS : CAREERS.filter(c => c.cat === cat);
  return `
    <div class="wrap page">
      <h1>All tech careers</h1>
      <p class="muted">${CAREERS.length} roles across the tech industry. Not sure? <a href="#/quiz/0">Take the quiz</a>.</p>
      <div class="filter-row">
        <button type="button" data-action="filter" data-cat="all" aria-pressed="${cat === "all"}">All</button>
        ${(Object.entries(CATEGORIES) as [CategoryId, string][]).map(([k, v]) => `<button type="button" data-action="filter" data-cat="${k}" aria-pressed="${cat === k}">${esc(v)}</button>`).join("")}
      </div>
      <div class="browse-grid stagger">
        ${list.map((c, i) => `
          <a href="${roadmapLink(c.id, answers)}" ${stagger(i)}>
            <div class="card">
              <span class="icon-tile" aria-hidden="true">${c.icon}</span>
              <h3 style="margin:0">${esc(c.title)}</h3>
              <p class="muted small" style="margin:0">${esc(c.blurb)}</p>
              <div class="meta-row"><span>⏱ ${formatMonths(c.months)}</span><span>💻 coding: ${["none", "a little", "some", "lots"][c.code]}</span></div>
            </div>
          </a>`).join("")}
      </div>
    </div>`;
}

function viewCountries(id?: string): string {
  const country = countryById(id) ?? countryById(answers.country) ?? COUNTRIES[0];
  return `
    <div class="wrap page">
      <h1>Tech job markets</h1>
      <p class="muted">Hubs, visa routes and job boards for top tech countries. Reviewed monthly; last reviewed ${COUNTRIES_UPDATED}.</p>
      <div class="filter-row">
        ${COUNTRIES.map(c => `<button type="button" data-action="country" data-id="${c.id}" aria-pressed="${c.id === country.id}">${c.flag} ${esc(c.name)}</button>`).join("")}
      </div>
      <div style="margin-top:1.5rem" class="stagger"><div>${countryBox(country)}</div></div>
    </div>`;
}

/* ---------- After-render animation hooks ---------- */
let revealObserver: IntersectionObserver | null = null;

function enhance(): void {
  // Reveal on scroll
  revealObserver?.disconnect();
  const items = app.querySelectorAll<HTMLElement>(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) items.forEach(el => el.classList.add("in"));
  else {
    revealObserver = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); revealObserver?.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    items.forEach((el, i) => { el.style.transitionDelay = `${Math.min(i % 4, 3) * 70}ms`; revealObserver!.observe(el); });
  }
  // Count-ups and fit bars
  app.querySelectorAll<HTMLElement>("[data-count]").forEach(el => countUp(el, Number(el.dataset.count), 1300, el.dataset.suffix ?? ""));
  requestAnimationFrame(() => requestAnimationFrame(() => {
    app.querySelectorAll<HTMLElement>("[data-fit]").forEach(el => { el.style.width = `${el.dataset.fit}%`; });
  }));
  // Visits
  app.querySelectorAll<HTMLElement>("[data-visits]").forEach(el => {
    if (visitCount === null) { el.textContent = "Free · No sign-up · 2 minutes"; return; }
    el.textContent = "0 visits";
    countUp(el, visitCount, 1600, " site visits");
  });
  updateRail();
}

/** Grow the roadmap rail as the reader scrolls. */
function updateRail(): void {
  const tl = app.querySelector<HTMLElement>("[data-timeline]");
  const fill = app.querySelector<HTMLElement>("[data-rail]");
  if (!tl || !fill) return;
  const r = tl.getBoundingClientRect();
  const progress = Math.min(1, Math.max(0, (window.innerHeight * 0.6 - r.top) / r.height));
  fill.style.height = `${progress * (r.height - 16)}px`;
  tl.querySelectorAll<HTMLElement>(".phase").forEach(ph => {
    const pr = ph.getBoundingClientRect();
    ph.classList.toggle("in", pr.top < window.innerHeight * 0.6);
  });
}
let railTicking = false;
window.addEventListener("scroll", () => {
  if (railTicking) return;
  railTicking = true;
  requestAnimationFrame(() => { updateRail(); railTicking = false; });
}, { passive: true });

function burst(x: number, y: number): void {
  if (reduceMotion) return;
  const wrap = document.createElement("div");
  wrap.className = "burst";
  wrap.style.left = `${x}px`;
  wrap.style.top = `${y}px`;
  const colors = ["#2ee6cf", "#ff7a59", "#c6f24e", "#ffffff"];
  for (let i = 0; i < 18; i++) {
    const p = document.createElement("i");
    const a = (Math.PI * 2 * i) / 18 + Math.random() * 0.4;
    const d = 50 + Math.random() * 70;
    p.style.setProperty("--dx", `${Math.cos(a) * d}px`);
    p.style.setProperty("--dy", `${Math.sin(a) * d}px`);
    p.style.setProperty("--r", `${Math.random() * 540}deg`);
    p.style.background = colors[i % colors.length];
    wrap.appendChild(p);
  }
  document.body.appendChild(wrap);
  setTimeout(() => wrap.remove(), 1000);
}

/* ---------- Router ---------- */
const MATCH_MESSAGES = ["Reading your answers…", "Weighing your interests…", `Scoring ${CAREERS.length} careers in Rust…`, "Building your roadmap…"];

function swap(html: string): void {
  const apply = (): void => {
    app.innerHTML = html;
    window.scrollTo(0, 0);
    enhance();
  };
  const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
  if (doc.startViewTransition && !reduceMotion) doc.startViewTransition(apply);
  else apply();
}

async function render(): Promise<void> {
  const { parts, params } = parseHash();
  let html = "";
  switch (parts[0]) {
    case "quiz": html = viewQuiz(Number(parts[1] ?? 0)); break;
    case "results":
      if (!matchedOnce && !reduceMotion && answers.country) {
        matchedOnce = true;
        swap(viewMatching());
        for (const msg of MATCH_MESSAGES) {
          await sleep(420);
          const el = document.getElementById("matching-msg");
          if (el) el.innerHTML = `<span>${esc(msg)}</span>`;
        }
        await sleep(300);
        if (!location.hash.startsWith("#/results")) return;
      }
      html = viewResults(); break;
    case "career": html = viewCareer(parts[1] ?? "", params); break;
    case "browse": html = viewBrowse(params); break;
    case "countries": html = viewCountries(parts[1]); break;
    default: html = viewHome();
  }
  if (!html) return;
  swap(html);
  const h = app.querySelector("h1, h2");
  document.title = (parts[0] && h ? `${h.textContent} · ` : "") + "TechPath — find your tech career";
  trackRoute();
}

/* ---------- Events ---------- */
app.addEventListener("click", e => {
  const el = (e.target as HTMLElement).closest<HTMLElement>("[data-action]");
  if (!el) return;
  const action = el.dataset.action;

  if (action === "pick") {
    const q = QUESTIONS.find(x => x.id === el.dataset.q)!;
    const v = el.dataset.v!;
    if (q.type === "multi") {
      const cur = (answers[q.id] as string[] | undefined) ?? [];
      if (cur.includes(v)) (answers[q.id] as string[]) = cur.filter(x => x !== v);
      else if (cur.length < (q.max ?? 3)) (answers[q.id] as string[]) = [...cur, v];
      else { toast(`You can pick up to ${q.max}`); return; }
      store.set("tp:answers", answers);
      // Update in place so the stagger animation doesn't replay
      el.setAttribute("aria-pressed", String(!cur.includes(v)));
      const n = (answers[q.id] as string[]).length;
      const pill = app.querySelector(".counter-pill");
      if (pill) pill.textContent = `${n}/${q.max}`;
      const next = app.querySelector<HTMLButtonElement>('[data-action="next"]');
      if (next) next.disabled = n === 0;
    } else {
      (answers as Record<string, unknown>)[q.id] = v;
      store.set("tp:answers", answers);
      el.parentElement!.querySelectorAll(".option").forEach(o => o.setAttribute("aria-pressed", String(o === el)));
      const step = QUESTIONS.indexOf(q);
      if (step === QUESTIONS.length - 1) {
        const next = app.querySelector<HTMLButtonElement>('[data-action="next"]');
        if (next) next.disabled = false;
        return;
      }
      setTimeout(() => go(`#/quiz/${step + 1}`), reduceMotion ? 0 : 260);
    }
  }
  if (action === "next") {
    const step = Number(el.dataset.step);
    if (step === QUESTIONS.length - 1) matchedOnce = false;
    go(step === QUESTIONS.length - 1 ? "#/results" : `#/quiz/${step + 1}`);
  }
  if (action === "restart") { answers = {}; store.set("tp:answers", answers); go("#/quiz/0"); }
  if (action === "filter") go(el.dataset.cat === "all" ? "#/browse" : `#/browse?cat=${el.dataset.cat}`);
  if (action === "country") go(`#/countries/${el.dataset.id}`);
  if (action === "print") window.print();
  if (action === "share") {
    const url = location.href;
    navigator.clipboard?.writeText(url).then(() => toast("Link copied"), () => toast("Couldn't copy. Copy the address bar instead."));
  }
  if (action === "reset-progress") {
    store.set(`tp:done:${el.dataset.career}`, {});
    void render();
    toast("Progress reset");
  }
});

app.addEventListener("change", e => {
  const el = e.target as HTMLInputElement | HTMLSelectElement;
  if (el.dataset.action === "tick" && el instanceof HTMLInputElement) {
    const key = `tp:done:${el.dataset.career}`;
    const done = store.get<Record<string, boolean>>(key, {});
    if (el.checked) done[el.dataset.key!] = true; else delete done[el.dataset.key!];
    store.set(key, done);

    const phase = el.closest<HTMLElement>(".phase")!;
    const boxes = phase.querySelectorAll<HTMLInputElement>("input");
    const n = phase.querySelectorAll("input:checked").length;
    phase.querySelector<HTMLElement>(".phase-bar i")!.style.width = `${(n / boxes.length) * 100}%`;
    const wasComplete = phase.classList.contains("complete");
    const complete = n === boxes.length;
    phase.classList.toggle("complete", complete);
    phase.querySelector(".node")!.textContent = complete ? "✓" : String(Number(phase.dataset.phase) + 1);
    if (complete && !wasComplete) {
      const r = phase.querySelector(".node")!.getBoundingClientRect();
      burst(r.left + r.width / 2, r.top + r.height / 2);
      toast(`🎉 ${phase.querySelector("h3")!.textContent} complete!`);
    }
    const all = app.querySelectorAll(".checklist input").length;
    const allDone = app.querySelectorAll(".checklist input:checked").length;
    const overall = app.querySelector("[data-overall]");
    if (overall) overall.textContent = `${allDone}/${all} done`;
  }
  if (el.dataset.action === "set-param") {
    const { parts, params } = parseHash();
    params[el.dataset.key!] = el.value;
    go(`#/${parts.join("/")}?${Object.entries(params).map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join("&")}`);
  }
});

/* ---------- Boot ---------- */
async function boot(): Promise<void> {
  try {
    await loadEngine();
    const ev = document.getElementById("engine-version");
    if (ev) ev.textContent = `Rust + WebAssembly engine v${version()}`;
  } catch (err) {
    console.error(err);
    app.innerHTML = `<div class="wrap page"><h1>Something went wrong</h1><p class="muted">The matching engine couldn't load. Try refreshing, or use a recent browser.</p></div>`;
    return;
  }
  window.addEventListener("hashchange", () => { void render(); });
  await render();

  startTracking();
  const n = await fetchVisits();
  if (n !== null) {
    visitCount = n;
    const foot = document.getElementById("visits-footer");
    if (foot) { foot.hidden = false; foot.textContent = `👀 ${fmt(n)} site visits`; }
    app.querySelectorAll<HTMLElement>("[data-visits]").forEach(el => countUp(el, n, 1600, " site visits"));
  } else {
    app.querySelectorAll<HTMLElement>("[data-visits]").forEach(el => { el.textContent = "Free · No sign-up · 2 minutes"; });
  }
}

void boot();
