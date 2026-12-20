# 🧭 TechPath — find your tech career

A free, no-sign-up site that asks 9 quick questions, matches you with tech careers that suit you, and gives you a step-by-step roadmap plus job market and visa notes for the country you want to work in.

**Live:** https://sujanchhetri.github.io/tech-career-roadmap/

## Features

- **Clickable quiz:** stage of life, interests, ideal workday, coding and maths comfort, work style, learning style, weekly hours, and target country
- **21 tech careers** across six groups: software, data and AI, security, infrastructure and IT, design and product, and business and communication
- **Matching with reasons:** each result explains *why* it fits you
- **Personal roadmap:** four phases with a timeline based on your weekly hours and starting point, plus a checklist that saves your progress in the browser
- **Certifications, free resources, entry-level job titles and outlook** for each role
- **14 job markets:** Australia, US, Canada, UK, Germany, Netherlands, Ireland, Singapore, UAE, Japan, New Zealand, India, remote, and "my country", each with hubs, visa routes, job boards, tips and an official government link
- Browse all careers without taking the quiz
- Shareable roadmap links, print or save as PDF, light and dark mode, mobile-first

## Tech

Plain HTML, CSS and JavaScript. No build step and no dependencies.

```
index.html
css/style.css
js/data-careers.js    # careers, traits, roadmaps, resources
js/data-countries.js  # job markets and visa routes
js/app.js             # quiz, scoring, routing, rendering
```

## Run locally

Open `index.html` in a browser, or:

```bash
python3 -m http.server 8000
```

## Deploy to GitHub Pages

1. Push to a repo named `tech-career-roadmap`
2. Settings → Pages → Source: *Deploy from a branch* → `main` / root
3. Your site is live at `https://<username>.github.io/tech-career-roadmap/`

## How matching works

Each career has trait weights (for example, Data Analyst: data 3, business 2, logic 1). Your interest and workday answers build your own trait profile, and the score is the overlap between the two. Penalties apply when a role needs more coding or maths than you want, and a bonus applies when the work style matches.

## Updating country info

Visa rules change often. Country notes were last checked in **December 2026**. Update `COUNTRIES_UPDATED` and the entries in `js/data-countries.js` when you refresh them.

## Disclaimer

General guidance only. Not migration, legal or career advice. Always check official government sources.

## License

MIT © Sujan Chhetri
