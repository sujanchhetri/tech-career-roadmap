/**
 * Site visits via GoatCounter (free, open source, no cookies).
 * Set the repository variable GOATCOUNTER_CODE (or VITE_GOATCOUNTER_CODE locally)
 * to your GoatCounter site code. With no code, nothing loads and the counter stays hidden.
 */
const CODE = (import.meta.env.VITE_GOATCOUNTER_CODE ?? "").trim();

export const visitsEnabled = CODE.length > 0;

export function startTracking(): void {
  if (!visitsEnabled) return;
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://gc.zgo.at/count.js";
  s.dataset.goatcounter = `https://${CODE}.goatcounter.com/count`;
  document.head.appendChild(s);
}

/** Count a view of a hash route, e.g. #/career/frontend → /career/frontend. */
export function trackRoute(): void {
  if (!visitsEnabled) return;
  const path = "/" + location.hash.replace(/^#\/?/, "").split("?")[0];
  window.goatcounter?.count?.({ path, title: document.title });
}

/** Total visits for the whole site, or null if unavailable. */
export async function fetchVisits(): Promise<number | null> {
  if (!visitsEnabled) return null;
  try {
    const res = await fetch(`https://${CODE}.goatcounter.com/counter/TOTAL.json`);
    if (!res.ok) return null;
    const data = (await res.json()) as { count?: string };
    const n = Number(String(data.count ?? "").replace(/\D/g, ""));
    return Number.isFinite(n) ? n : null;
  } catch {
    return null;
  }
}
