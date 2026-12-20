(function () {
  "use strict";

  /* ---------- Questions ---------- */
  const QUESTIONS = [
    {
      id: "stage", type: "single",
      title: "Where are you right now?",
      sub: "This shapes your starting point and timeline.",
      options: [
        { v: "school", icon: "🎒", label: "High school student", desc: "Exploring options early" },
        { v: "uni-tech", icon: "💻", label: "Studying IT or computing", desc: "Uni, TAFE or college" },
        { v: "uni-other", icon: "📚", label: "Studying something else", desc: "Curious about tech" },
        { v: "changer", icon: "🔄", label: "Switching careers", desc: "Working in another field" },
        { v: "in-tech", icon: "🚀", label: "Already in tech", desc: "Want a different role" },
        { v: "returning", icon: "🌱", label: "Returning to work", desc: "After a break" }
      ]
    },
    {
      id: "interests", type: "multi", max: 3,
      title: "What sounds interesting to you?",
      sub: "Pick up to 3.",
      options: [
        { v: "web", icon: "🌐", label: "Websites and apps", traits: { build_ui: 3, design: 1 } },
        { v: "puzzles", icon: "🧩", label: "Logic puzzles", traits: { logic: 3, quality: 1 } },
        { v: "data", icon: "📈", label: "Numbers and patterns", traits: { data: 3 } },
        { v: "security", icon: "🔐", label: "Hacking and security", traits: { security: 3 } },
        { v: "infra", icon: "🖧", label: "Servers, cloud and networks", traits: { infra: 3 } },
        { v: "design", icon: "🎨", label: "Design and user experience", traits: { design: 3 } },
        { v: "ai", icon: "🤖", label: "Artificial intelligence", traits: { ai: 3, data: 1 } },
        { v: "hardware", icon: "🔧", label: "Gadgets and electronics", traits: { hardware: 3 } },
        { v: "games", icon: "🎮", label: "Video games", traits: { games: 3, build_ui: 1 } },
        { v: "people", icon: "🗣️", label: "Leading and working with people", traits: { people: 3, business: 1 } },
        { v: "writing", icon: "✍️", label: "Writing and explaining", traits: { writing: 3 } },
        { v: "business", icon: "💼", label: "Business and strategy", traits: { business: 3 } }
      ]
    },
    {
      id: "day", type: "single",
      title: "Which of these would make your day?",
      sub: "Go with your gut.",
      options: [
        { v: "build", icon: "🚢", label: "Shipping a feature people use today", traits: { build_ui: 2, logic: 1 } },
        { v: "fix", icon: "🐛", label: "Finding out why something broke", traits: { logic: 2, quality: 2, infra: 1 } },
        { v: "insight", icon: "💡", label: "Turning messy data into an answer", traits: { data: 2, business: 1 } },
        { v: "defend", icon: "🚨", label: "Stopping an attack before it does damage", traits: { security: 2 } },
        { v: "automate", icon: "⚡", label: "Automating a boring task forever", traits: { infra: 2, logic: 1 } },
        { v: "users", icon: "👥", label: "Talking to users and deciding what to build", traits: { people: 2, business: 1, design: 1 } },
        { v: "explain", icon: "📖", label: "Making something complex easy to understand", traits: { writing: 2, people: 1 } },
        { v: "tinker", icon: "🔌", label: "Getting hardware and code to work together", traits: { hardware: 2, logic: 1 } }
      ]
    },
    {
      id: "code", type: "single",
      title: "How do you feel about writing code?",
      sub: "Be honest. Plenty of tech jobs need little or none.",
      options: [
        { v: "3", icon: "😍", label: "I love it, or I think I would" },
        { v: "2", icon: "🙂", label: "Happy to do some" },
        { v: "1", icon: "😐", label: "A little, if I have to" },
        { v: "0", icon: "🙅", label: "I'd rather not" }
      ]
    },
    {
      id: "math", type: "single",
      title: "How comfortable are you with maths?",
      sub: "Statistics, algebra, that kind of thing.",
      options: [
        { v: "3", icon: "🧮", label: "Very comfortable", desc: "I enjoy it" },
        { v: "2", icon: "➗", label: "It's okay", desc: "I can manage" },
        { v: "1", icon: "😅", label: "Not my thing", desc: "I'd keep it light" }
      ]
    },
    {
      id: "style", type: "single",
      title: "How do you like to work?",
      sub: "",
      options: [
        { v: "solo", icon: "🎧", label: "Deep focus on my own", desc: "Headphones on, problem solving" },
        { v: "team", icon: "🤝", label: "Collaborating in a team", desc: "Daily chats, shared goals" },
        { v: "client", icon: "☎️", label: "Helping people directly", desc: "Customers, users, stakeholders" }
      ]
    },
    {
      id: "learn", type: "single",
      title: "How would you like to learn?",
      sub: "",
      options: [
        { v: "degree", icon: "🎓", label: "A degree or diploma", desc: "Structured and recognised" },
        { v: "self", icon: "🧑‍💻", label: "Self-taught with free resources", desc: "Flexible and cheap" },
        { v: "certs", icon: "📜", label: "Certifications and short courses", desc: "Focused, job-linked" },
        { v: "mix", icon: "🔀", label: "A mix of everything", desc: "Whatever works" }
      ]
    },
    {
      id: "hours", type: "single",
      title: "How many hours a week can you spend learning?",
      sub: "We'll use this to estimate your timeline.",
      options: [
        { v: "5", icon: "🐢", label: "About 5 hours" },
        { v: "10", icon: "🚶", label: "About 10 hours" },
        { v: "20", icon: "🏃", label: "About 20 hours" },
        { v: "35", icon: "🚀", label: "Full-time (35+)" }
      ]
    },
    {
      id: "country", type: "single", countries: true,
      title: "Where do you want to work?",
      sub: "We'll add job market and visa notes for that country.",
      options: COUNTRIES.map(c => ({ v: c.id, icon: c.flag, label: c.name }))
    }
  ];

  const STAGE_NOTES = {
    school: { factor: 1.2, title: "Starting at school", text: "You have time on your side. Take maths and digital technology subjects if you can, try free courses in the holidays, and join coding clubs, hackathons or robotics teams. Your timeline assumes you learn alongside school." },
    "uni-tech": { factor: 0.7, title: "Studying IT already", text: "Your coursework covers a lot of the foundations. Focus on projects and internships: apply for summer internships and graduate programs early, and treat side projects as your proof." },
    "uni-other": { factor: 1, title: "Studying something else", text: "Your other field is an advantage: tech + health, finance, law or education is a powerful mix. Pick tech electives or a minor if you can, and aim for roles in your field's industry." },
    changer: { factor: 1, title: "Switching careers", text: "Lead with transferable skills: customer service, problem solving, domain knowledge. Look for hybrid roles in your current industry, and see whether your employer has internal tech roles you could move into." },
    "in-tech": { factor: 0.6, title: "Already in tech", text: "An internal move is usually the fastest route. Volunteer for projects that touch your target role, find a mentor in that team, and build a couple of focused projects to show the switch." },
    returning: { factor: 1, title: "Returning to work", text: "Look for returnship programs, which many large tech firms run for people coming back after a break. Refresh fundamentals first, and be upfront and confident about your gap." }
  };

  const LEARN_NOTES = {
    degree: "You prefer structured study. Look at degrees and diplomas in: ",
    self: "You prefer learning on your own. Start with the free resources below, and use projects to prove your skills.",
    certs: "You prefer certifications. The ones worth your time for this role are listed under Certifications below. Pair them with the projects in phase 3.",
    mix: "A mix works well: free resources to start, a certification to show employers, and projects to prove it."
  };

  const PHASE_SPLIT = [0.2, 0.35, 0.3, 0.15];

  /* ---------- Storage (safe) ---------- */
  const store = {
    get(k, fallback) {
      try { const v = localStorage.getItem(k); return v === null ? fallback : JSON.parse(v); } catch (e) { return fallback; }
    },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage unavailable */ } }
  };

  let answers = store.get("tp:answers", {});

  /* ---------- Helpers ---------- */
  const app = document.getElementById("app");
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const careerById = id => CAREERS.find(c => c.id === id);
  const countryById = id => COUNTRIES.find(c => c.id === id);

  function parseHash() {
    const raw = location.hash.replace(/^#\/?/, "");
    const [path, query] = raw.split("?");
    const parts = path.split("/").filter(Boolean);
    const params = {};
    (query || "").split("&").filter(Boolean).forEach(p => {
      const [k, v] = p.split("=");
      params[decodeURIComponent(k)] = decodeURIComponent(v || "");
    });
    return { parts, params };
  }

  function go(hash) { location.hash = hash; }

  function toast(msg) {
    let t = document.querySelector(".toast");
    if (!t) { t = document.createElement("div"); t.className = "toast"; document.body.appendChild(t); }
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove("show"), 2200);
  }

  function formatMonths(m) {
    if (m < 1.5) return "about a month";
    if (m < 18) return `about ${Math.round(m)} months`;
    const y = m / 12;
    return `about ${y < 2.25 ? Math.round(y * 2) / 2 : Math.round(y)} years`;
  }

  /* ---------- Scoring ---------- */
  function userTraits(a) {
    const t = {};
    const add = traits => Object.entries(traits || {}).forEach(([k, v]) => { t[k] = (t[k] || 0) + v; });
    const qi = QUESTIONS.find(q => q.id === "interests");
    (a.interests || []).forEach(v => add((qi.options.find(o => o.v === v) || {}).traits));
    const qd = QUESTIONS.find(q => q.id === "day");
    if (a.day) add((qd.options.find(o => o.v === a.day) || {}).traits);
    return t;
  }

  function scoreCareers(a) {
    const ut = userTraits(a);
    const code = Number(a.code ?? 2);
    const math = Number(a.math ?? 2);
    return CAREERS.map(c => {
      let score = 0;
      const contrib = [];
      Object.entries(c.traits).forEach(([k, w]) => {
        const s = w * (ut[k] || 0);
        if (s > 0) contrib.push([k, s]);
        score += s;
      });
      const codeDiff = c.code - code;
      score -= codeDiff > 0 ? codeDiff * 5 : -codeDiff * 1.5;
      const mathDiff = c.math - math;
      if (mathDiff > 0) score -= mathDiff * 4;
      const styleFit = a.style && c.style.includes(a.style);
      if (styleFit) score += 4;
      contrib.sort((x, y) => y[1] - x[1]);
      return { career: c, score, contrib, styleFit, codeFit: codeDiff <= 0, mathFit: mathDiff <= 0 };
    }).sort((x, y) => y.score - x.score);
  }

  function reasons(r, a) {
    const out = [];
    r.contrib.slice(0, 2).forEach(([k]) => out.push(`You're drawn to ${TRAIT_LABELS[k]}`));
    if (r.styleFit) {
      const s = { solo: "deep focused work", team: "working in a team", client: "helping people directly" }[a.style];
      out.push(`Suits your preference for ${s}`);
    }
    if (r.career.code === 0 && Number(a.code) <= 1) out.push("Needs little or no coding");
    else if (r.codeFit && r.career.code >= 2) out.push("Matches your appetite for coding");
    if (!r.mathFit) out.push("Heads up: needs more maths than you'd prefer");
    return out.slice(0, 4);
  }

  /* ---------- Views ---------- */
  function viewHome() {
    const hasAnswers = answers && answers.country;
    return `
      <section class="hero">
        <span class="eyebrow">Free · No sign-up · About 2 minutes</span>
        <h1>Find your path <span>into tech</span></h1>
        <p class="lead">Answer 9 quick questions. We'll match you with tech careers that suit you, then give you a step-by-step roadmap and job market notes for the country you want to work in.</p>
        <div class="btn-row">
          <a class="btn" href="#/quiz/0">Start the quiz →</a>
          ${hasAnswers ? `<a class="btn secondary" href="#/results">See my last results</a>` : `<a class="btn secondary" href="#/browse">Browse ${CAREERS.length} careers</a>`}
        </div>
      </section>
      <section class="feature-grid">
        <div class="card"><span class="feature-icon">🎯</span><h3>Matched to you</h3><p class="muted">Based on your interests, how you like to work, and how you feel about coding and maths.</p></div>
        <div class="card"><span class="feature-icon">🗺️</span><h3>Step-by-step roadmap</h3><p class="muted">Four phases, real projects, certifications and free resources, with a timeline based on your hours.</p></div>
        <div class="card"><span class="feature-icon">🌏</span><h3>${COUNTRIES.length - 2} countries + remote</h3><p class="muted">Tech hubs, visa routes and job boards for top tech countries, checked ${COUNTRIES_UPDATED}.</p></div>
      </section>`;
  }

  function viewQuiz(step) {
    const q = QUESTIONS[step];
    if (!q) return go("#/results"), "";
    const pct = Math.round((step / QUESTIONS.length) * 100);
    const val = answers[q.id];
    const selected = v => q.type === "multi" ? (val || []).includes(v) : val === v;
    const canNext = q.type === "multi" ? (val || []).length > 0 : !!val;
    const last = step === QUESTIONS.length - 1;
    return `
      <div class="progress" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><div style="width:${pct}%"></div></div>
      <div class="step-label">Question ${step + 1} of ${QUESTIONS.length}</div>
      <section class="question">
        <h2>${esc(q.title)}</h2>
        ${q.sub ? `<p class="sub">${esc(q.sub)}${q.type === "multi" ? ` <b>${(val || []).length}/${q.max}</b>` : ""}</p>` : ""}
        <div class="options${q.countries ? " countries" : ""}">
          ${q.options.map(o => `
            <button class="option" type="button" data-action="pick" data-q="${q.id}" data-v="${esc(o.v)}" aria-pressed="${selected(o.v)}">
              <span class="icon">${o.icon}</span>
              <span><strong>${esc(o.label)}</strong>${o.desc ? `<small>${esc(o.desc)}</small>` : ""}</span>
            </button>`).join("")}
        </div>
        <div class="quiz-nav">
          ${step > 0 ? `<a class="btn ghost" href="#/quiz/${step - 1}">← Back</a>` : `<a class="btn ghost" href="#/">← Home</a>`}
          ${q.type === "multi" || last
            ? `<button class="btn" type="button" data-action="next" data-step="${step}" ${canNext ? "" : "disabled"}>${last ? "See my matches →" : "Next →"}</button>`
            : `<span class="muted small">Tap an option to continue</span>`}
        </div>
      </section>`;
  }

  function roadmapLink(id, a) {
    const p = [];
    if (a.country) p.push(`c=${a.country}`);
    if (a.hours) p.push(`h=${a.hours}`);
    if (a.stage) p.push(`s=${a.stage}`);
    if (a.learn) p.push(`l=${a.learn}`);
    return `#/career/${id}${p.length ? "?" + p.join("&") : ""}`;
  }

  function viewResults() {
    if (!answers.interests || !answers.country) return go("#/quiz/0"), "";
    const ranked = scoreCareers(answers);
    const top = ranked.slice(0, 3);
    const labels = ["Best match", "Strong match", "Also worth a look"];
    const country = countryById(answers.country);
    return `
      <h1>Your top tech careers</h1>
      <p class="muted">Based on your answers${country ? `, with notes for ${country.flag} ${esc(country.name)}` : ""}. Pick one to see your roadmap.</p>
      <div class="results-list">
        ${top.map((r, i) => `
          <article class="card result-card">
            <div><span class="match-badge${i === 0 ? " best" : ""}">${labels[i]}</span></div>
            <div class="result-head">
              <span class="big-icon">${r.career.icon}</span>
              <div><h2 style="margin:0">${esc(r.career.title)}</h2><p class="muted" style="margin:0">${esc(r.career.blurb)}</p></div>
            </div>
            <ul class="why">${reasons(r, answers).map(x => `<li>${esc(x)}</li>`).join("")}</ul>
            <div class="btn-row"><a class="btn${i === 0 ? "" : " secondary"}" href="${roadmapLink(r.career.id, answers)}">View roadmap →</a></div>
          </article>`).join("")}
      </div>
      <h3>Other careers you could explore</h3>
      <div class="others">
        ${ranked.slice(3, 9).map(r => `<a class="chip" href="${roadmapLink(r.career.id, answers)}">${r.career.icon} ${esc(r.career.title)}</a>`).join("")}
      </div>
      <div class="btn-row" style="margin-top:2rem">
        <button class="btn secondary" type="button" data-action="restart">Retake the quiz</button>
        <a class="btn ghost" href="#/browse">Browse all careers</a>
      </div>`;
  }

  function viewCountryBox(country, careerTitle) {
    if (!country) return "";
    return `
      <div class="card country-box">
        <h3><span>${country.flag}</span> Working in ${esc(country.name)}</h3>
        <p class="muted">${esc(country.demand)}</p>
        <p><b>Main hubs:</b> ${country.hubs.map(esc).join(", ")}</p>
        <h3 style="margin-top:1rem">${country.id === "remote" || country.id === "other" ? "Ways to work" : "Visa and work routes"}</h3>
        ${country.routes.map(r => `<div class="route"><b>${esc(r.n)}</b><span>${esc(r.d)}</span></div>`).join("")}
        <div class="two-col" style="margin-top:1rem">
          <div><h3>Where to find ${careerTitle ? "these" : ""} jobs</h3><ul class="tag-list">${country.boards.map(b => `<li>${esc(b)}</li>`).join("")}</ul></div>
          <div><h3>Local tips</h3><ul class="list">${country.tips.map(t => `<li>${esc(t)}</li>`).join("")}</ul></div>
        </div>
        ${country.official.u ? `<p class="small" style="margin-top:1rem">✅ Always check the official source: <a href="${esc(country.official.u)}" target="_blank" rel="noopener">${esc(country.official.n)}</a></p>` : ""}
        <p class="small muted">Notes checked ${COUNTRIES_UPDATED}. Not migration advice.</p>
      </div>`;
  }

  function viewCareer(id, params) {
    const c = careerById(id);
    if (!c) return `<h1>Career not found</h1><p><a href="#/browse">Browse all careers</a></p>`;
    const hours = Number(params.h || answers.hours || 10);
    const stage = params.s || answers.stage || "changer";
    const learn = params.l || answers.learn || "mix";
    const countryId = params.c || answers.country || "";
    const country = countryById(countryId);
    const sn = STAGE_NOTES[stage] || STAGE_NOTES.changer;
    const totalMonths = Math.max(2, c.months * (10 / hours) * sn.factor);

    let cursor = 0;
    const phaseTimes = PHASE_SPLIT.map(f => {
      const start = cursor; cursor += totalMonths * f;
      return [start, cursor];
    });
    const when = ([s, e]) => {
      const sm = Math.max(1, Math.round(s + 1 - 0.5)), em = Math.max(sm, Math.round(e));
      return sm === em ? `Month ${sm}` : `Months ${sm}–${em}`;
    };

    const done = store.get(`tp:done:${c.id}`, {});
    const learnText = learn === "degree"
      ? `${LEARN_NOTES.degree}${c.degrees.join(", ")}.`
      : LEARN_NOTES[learn];

    const countryOptions = COUNTRIES.map(x => `<option value="${x.id}" ${x.id === countryId ? "selected" : ""}>${x.flag} ${esc(x.name)}</option>`).join("");
    const hourOptions = [5, 10, 20, 35].map(h => `<option value="${h}" ${h === hours ? "selected" : ""}>${h === 35 ? "Full-time" : h + " h/week"}</option>`).join("");

    return `
      <a class="btn ghost no-print" href="${answers.country ? "#/results" : "#/browse"}">← ${answers.country ? "Back to my matches" : "All careers"}</a>
      <div class="roadmap-hero">
        <span class="big-icon">${c.icon}</span>
        <div>
          <h1 style="margin-bottom:.25rem">${esc(c.title)}</h1>
          <p class="muted" style="margin:0">${esc(c.blurb)}</p>
        </div>
      </div>

      <div class="stats">
        <div class="stat"><b>${formatMonths(totalMonths)}</b><span>to job-ready at ${hours === 35 ? "full-time" : hours + " h/week"}</span></div>
        <div class="stat"><b>${["None", "A little", "Some", "Lots"][c.code]}</b><span>coding</span></div>
        <div class="stat"><b>${["Light", "Light", "Moderate", "Heavy"][c.math]}</b><span>maths</span></div>
        <div class="stat"><b>${esc(c.entry[0])}</b><span>typical first job title</span></div>
      </div>

      <div class="btn-row no-print" style="margin-bottom:1rem">
        <label class="small muted">Country <select class="country-select" data-action="set-param" data-key="c">${countryOptions}</select></label>
        <label class="small muted">Time <select class="country-select" data-action="set-param" data-key="h">${hourOptions}</select></label>
      </div>

      <div class="callout">
        <p><b>${esc(sn.title)}:</b> ${esc(sn.text)}</p>
        <p style="margin:0"><b>Your learning route:</b> ${esc(learnText)}</p>
      </div>

      <section class="section">
        <h2>Your roadmap</h2>
        <p class="muted small">Tick things off as you go. Your progress is saved in this browser.</p>
        <div class="timeline">
          ${c.phases.map(([title, items], pi) => {
            const n = items.filter((_, ii) => done[`${pi}-${ii}`]).length;
            return `
            <div class="phase card" data-n="${pi + 1}">
              <div class="phase-head">
                <h3 style="margin:0">${esc(title)}</h3>
                <span class="when">${when(phaseTimes[pi])}</span>
              </div>
              <ul class="checklist">
                ${items.map((it, ii) => `
                  <li><label><input type="checkbox" data-action="tick" data-career="${c.id}" data-key="${pi}-${ii}" ${done[`${pi}-${ii}`] ? "checked" : ""}><span>${esc(it)}</span></label></li>`).join("")}
              </ul>
              <div class="phase-progress" data-progress="${pi}">${n ? `${n}/${items.length} done` : ""}</div>
            </div>`;
          }).join("")}
        </div>
      </section>

      <section class="section two-col">
        <div class="card">
          <h3>📜 Certifications</h3>
          <ul class="list">${c.certs.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
        </div>
        <div class="card">
          <h3>📚 Free and popular resources</h3>
          <ul class="list">${c.resources.map(r => `<li>${r.u ? `<a href="${esc(r.u)}" target="_blank" rel="noopener">${esc(r.n)}</a>` : esc(r.n)}</li>`).join("")}</ul>
        </div>
        <div class="card">
          <h3>💼 Entry-level job titles to search</h3>
          <ul class="tag-list">${c.entry.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
        </div>
        <div class="card">
          <h3>🔭 Outlook</h3>
          <p class="muted">${esc(c.outlook)}</p>
        </div>
      </section>

      <section class="section">
        <h2>Job market</h2>
        ${country ? viewCountryBox(country, c.title) : `<p class="muted">Pick a country above to see hubs, visa routes and job boards.</p>`}
      </section>

      <div class="btn-row no-print">
        <button class="btn" type="button" data-action="share">🔗 Copy link to this roadmap</button>
        <button class="btn secondary" type="button" data-action="print">🖨️ Print or save as PDF</button>
        <button class="btn ghost" type="button" data-action="reset-progress" data-career="${c.id}">Reset progress</button>
      </div>`;
  }

  function viewBrowse(params) {
    const cat = params.cat || "all";
    const list = cat === "all" ? CAREERS : CAREERS.filter(c => c.cat === cat);
    return `
      <h1>All tech careers</h1>
      <p class="muted">${CAREERS.length} roles across the tech industry. Not sure? <a href="#/quiz/0">Take the quiz</a>.</p>
      <div class="filter-row">
        <button type="button" data-action="filter" data-cat="all" aria-pressed="${cat === "all"}">All</button>
        ${Object.entries(CATEGORIES).map(([k, v]) => `<button type="button" data-action="filter" data-cat="${k}" aria-pressed="${cat === k}">${esc(v)}</button>`).join("")}
      </div>
      <div class="browse-grid">
        ${list.map(c => `
          <a href="${roadmapLink(c.id, answers)}">
            <div class="card">
              <span class="feature-icon">${c.icon}</span>
              <h3>${esc(c.title)}</h3>
              <p class="muted small">${esc(c.blurb)}</p>
              <p class="small" style="margin:0"><b>${formatMonths(c.months)}</b> <span class="muted">at 10 h/week · coding: ${["none", "a little", "some", "lots"][c.code]}</span></p>
            </div>
          </a>`).join("")}
      </div>`;
  }

  function viewCountries(id) {
    const country = countryById(id) || countryById(answers.country) || COUNTRIES[0];
    return `
      <h1>Tech job markets</h1>
      <p class="muted">Hubs, visa routes and job boards for top tech countries. Checked ${COUNTRIES_UPDATED}.</p>
      <div class="filter-row">
        ${COUNTRIES.map(c => `<button type="button" data-action="country" data-id="${c.id}" aria-pressed="${c.id === country.id}">${c.flag} ${esc(c.name)}</button>`).join("")}
      </div>
      <div style="margin-top:1.25rem">${viewCountryBox(country)}</div>`;
  }

  /* ---------- Router ---------- */
  function render() {
    const { parts, params } = parseHash();
    let html;
    switch (parts[0]) {
      case "quiz": html = viewQuiz(Number(parts[1] || 0)); break;
      case "results": html = viewResults(); break;
      case "career": html = viewCareer(parts[1], params); break;
      case "browse": html = viewBrowse(params); break;
      case "countries": html = viewCountries(parts[1]); break;
      default: html = viewHome();
    }
    if (html === undefined || html === "") return;
    app.innerHTML = html;
    window.scrollTo(0, 0);
    const titleEl = app.querySelector("h1, h2");
    document.title = (parts[0] && titleEl ? titleEl.textContent + " · " : "") + "TechPath";
  }

  /* ---------- Events ---------- */
  app.addEventListener("click", e => {
    const el = e.target.closest("[data-action]");
    if (!el) return;
    const action = el.dataset.action;

    if (action === "pick") {
      const q = QUESTIONS.find(x => x.id === el.dataset.q);
      const v = el.dataset.v;
      if (q.type === "multi") {
        const cur = answers[q.id] || [];
        if (cur.includes(v)) answers[q.id] = cur.filter(x => x !== v);
        else if (cur.length < q.max) answers[q.id] = cur.concat(v);
        else { toast(`You can pick up to ${q.max}`); return; }
        store.set("tp:answers", answers);
        render();
      } else {
        answers[q.id] = v;
        store.set("tp:answers", answers);
        const step = QUESTIONS.indexOf(q);
        if (step === QUESTIONS.length - 1) { render(); return; }
        setTimeout(() => go(`#/quiz/${step + 1}`), 150);
        el.setAttribute("aria-pressed", "true");
        el.parentElement.querySelectorAll(".option").forEach(o => { if (o !== el) o.setAttribute("aria-pressed", "false"); });
      }
    }
    if (action === "next") {
      const step = Number(el.dataset.step);
      go(step === QUESTIONS.length - 1 ? "#/results" : `#/quiz/${step + 1}`);
    }
    if (action === "restart") { answers = {}; store.set("tp:answers", answers); go("#/quiz/0"); }
    if (action === "filter") go(el.dataset.cat === "all" ? "#/browse" : `#/browse?cat=${el.dataset.cat}`);
    if (action === "country") go(`#/countries/${el.dataset.id}`);
    if (action === "print") window.print();
    if (action === "share") {
      const url = location.href;
      if (navigator.clipboard) navigator.clipboard.writeText(url).then(() => toast("Link copied"), () => prompt("Copy this link:", url));
      else prompt("Copy this link:", url);
    }
    if (action === "reset-progress") {
      store.set(`tp:done:${el.dataset.career}`, {});
      render();
      toast("Progress reset");
    }
  });

  app.addEventListener("change", e => {
    const el = e.target;
    if (el.dataset.action === "tick") {
      const key = `tp:done:${el.dataset.career}`;
      const done = store.get(key, {});
      if (el.checked) done[el.dataset.key] = true; else delete done[el.dataset.key];
      store.set(key, done);
      const pi = el.dataset.key.split("-")[0];
      const phase = el.closest(".phase");
      const total = phase.querySelectorAll("input").length;
      const n = phase.querySelectorAll("input:checked").length;
      phase.querySelector(`[data-progress="${pi}"]`).textContent = n ? (n === total ? "✓ Phase complete" : `${n}/${total} done`) : "";
    }
    if (el.dataset.action === "set-param") {
      const { parts, params } = parseHash();
      params[el.dataset.key] = el.value;
      const q = Object.entries(params).map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join("&");
      go(`#/${parts.join("/")}?${q}`);
    }
  });

  window.addEventListener("hashchange", render);
  render();
})();
