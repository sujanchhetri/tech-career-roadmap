# 🧭 TechPath — find your tech career

An animated, no-sign-up site that asks 9 quick questions, matches you with tech careers using a **Rust engine compiled to WebAssembly**, and gives you a step-by-step roadmap plus job market and visa notes for the country you want to work in.

**Live:** https://sujanchhetri.github.io/tech-career-roadmap/

## Features

- **Clickable quiz:** stage of life, interests, ideal workday, coding and maths comfort, work style, learning style, weekly hours, and target country
- **21 tech careers** across six groups: software, data and AI, security, infrastructure and IT, design and product, and business and communication
- **Rust/WebAssembly matching engine:** scores every career, explains why each fits, and builds the roadmap timeline
- **Personal roadmap:** four phases timed to your hours and starting point, plus a checklist with progress saved in the browser and confetti when you finish a phase
- **14 job markets:** hubs, visa routes, job boards, local tips and official government links. Reviewed monthly.
- **Site visits counter** via GoatCounter (free, open source, no cookies)
- Animated hero road, page transitions, scroll reveals and count-ups. All of it respects `prefers-reduced-motion`.
- Light and dark mode, mobile-first, printable roadmaps, shareable links

## Tech stack

| Part | Tech |
|---|---|
| Matching engine | Rust → WebAssembly (`wasm-bindgen`, `wasm-pack`) |
| Front end | TypeScript (strict), Vite, plain CSS animations |
| Hosting | GitHub Pages, deployed by GitHub Actions |
| Analytics | GoatCounter (optional) |

```
engine/               Rust crate: ranking + timeline, with unit tests
  src/lib.rs
src/
  main.ts             views, routing, animations
  engine.ts           typed wrapper around the wasm module
  questions.ts        quiz questions and notes
  visits.ts           GoatCounter tracking + visit count
  data/careers.ts     21 careers with roadmaps and resources
  data/countries.ts   14 job markets and visa routes
  styles.css
.github/workflows/deploy.yml
```

## Run locally

You need Node 22+, Rust with the `wasm32-unknown-unknown` target, and wasm-pack.

```bash
rustup target add wasm32-unknown-unknown
cargo install wasm-pack
npm install
npm run dev        # builds the engine, then starts Vite
npm test           # Rust unit tests
npm run build      # production build in dist/
```

## Deploy

Pushing to `main` runs the workflow, which tests the engine, builds wasm and the site, and deploys to GitHub Pages.

One-time setup: **Settings → Pages → Source: GitHub Actions**.

### Site visits (optional)

1. Create a free site at [goatcounter.com](https://www.goatcounter.com) (for example `techpath` → `techpath.goatcounter.com`)
2. In GoatCounter: **Settings → Allow adding visitor counts on your website**
3. In this repo: **Settings → Secrets and variables → Actions → Variables → New variable** named `GOATCOUNTER_CODE`, with your code (for example `techpath`)
4. Re-run the workflow. With no code set, the counter stays hidden.

## How matching works

Each career has trait weights (for example, Data Analyst: data 3, business 2, logic 1). Your interest and workday answers build your own trait profile, and the Rust engine scores the overlap. Penalties apply when a role needs more coding or maths than you want, and a bonus applies when the work style matches. Scores are normalised into a fit percentage for the animated meters.

## Keeping visa info current

Country notes live in `src/data/countries.ts` with a `COUNTRIES_UPDATED` date.

A GitHub Actions workflow (`.github/workflows/visa-check.yml`) runs on the 1st of every month:

1. It visits each official page in `visa-watch/pages.json` (immigration sites for 11 countries).
2. It extracts the main text, ignoring menus, footers, cookie banners and "last updated" lines.
3. It compares the text with last month's snapshot in `visa-watch/snapshots/` and commits the new snapshots, so every change has a full diff.
4. If a page changed, or couldn't be reached, it opens an issue labelled `visa-check` showing the added and removed lines.

The watcher flags changes. It doesn't rewrite the site, so review the issue and update `countries.ts` by hand. Some government sites block automated visitors; those show up under "Couldn't check". Run it any time from **Actions → Monthly visa page check → Run workflow**.

## Disclaimer

General guidance only. Not migration, legal or career advice. Always check official government sources.

## License

MIT © Sujan Chhetri
