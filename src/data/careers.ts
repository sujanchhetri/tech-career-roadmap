import type { Career, CategoryId, Trait } from "../types";

/*
 * Career data for TechPath.
 * traits: how strongly each interest fits the role (0-3).
 * code / math: how much the role needs (0 = none, 3 = a lot).
 * style: work styles that suit it (solo, team, client).
 * months: rough time to be job-ready from scratch at ~10 hours a week.
 * phases: [title, [items]] in order. Phase 3 is always projects.
 */
export const TRAIT_LABELS: Record<Trait, string> = {
  build_ui: "building things people use",
  logic: "solving logic problems",
  data: "working with data",
  security: "security and hacking",
  infra: "servers, cloud and networks",
  design: "design and user experience",
  ai: "artificial intelligence",
  hardware: "gadgets and electronics",
  games: "games",
  people: "working with people",
  writing: "writing and explaining",
  business: "business and strategy",
  quality: "making sure things work properly"
};

export const CATEGORIES: Record<CategoryId, string> = {
  build: "Build software",
  data: "Data & AI",
  secure: "Security",
  infra: "Infrastructure & IT",
  design: "Design & product",
  bridge: "Business & communication"
};

export const CAREERS: Career[] = [
  {
    id: "frontend", title: "Frontend Developer", icon: "🖥️", cat: "build",
    blurb: "Builds the parts of websites and web apps that people see, click and use.",
    traits: { build_ui: 3, design: 2, logic: 1 }, code: 3, math: 1, style: ["team", "solo"], months: 9,
    entry: ["Junior Frontend Developer", "Web Developer", "UI Developer"],
    degrees: ["Computer Science", "Software Engineering", "Information Technology"],
    phases: [
      ["Foundations", ["HTML and semantic markup", "CSS layout with Flexbox and Grid", "JavaScript basics: variables, functions, DOM", "Git and GitHub"]],
      ["Core skills", ["Modern JavaScript: modules, async/await, fetch", "One framework: React, Vue or Svelte", "Responsive design and accessibility (WCAG)", "TypeScript basics"]],
      ["Build projects", ["Personal portfolio site", "App that uses a public API (weather, movies, sport)", "Accessible e-commerce product page with a cart", "Contribute a fix to an open-source project"]],
      ["Job ready", ["Testing basics: Vitest or Jest, plus Playwright", "Performance: Lighthouse, image and bundle size", "Polish your GitHub and LinkedIn", "Practise take-home tasks and live coding"]]
    ],
    certs: ["Not required: your portfolio matters most", "Meta Front-End Developer certificate (Coursera), optional"],
    resources: [
      { n: "The Odin Project", u: "https://www.theodinproject.com" },
      { n: "MDN Web Docs", u: "https://developer.mozilla.org" },
      { n: "freeCodeCamp", u: "https://www.freecodecamp.org" },
      { n: "roadmap.sh: Frontend", u: "https://roadmap.sh/frontend" }
    ],
    outlook: "Junior roles are competitive. Strong accessibility skills and polished projects help you stand out."
  },
  {
    id: "backend", title: "Backend Developer", icon: "⚙️", cat: "build",
    blurb: "Builds the servers, APIs and databases that power apps behind the scenes.",
    traits: { logic: 3, infra: 2, data: 1, quality: 1 }, code: 3, math: 2, style: ["solo", "team"], months: 10,
    entry: ["Junior Backend Developer", "Software Engineer (Graduate)", "API Developer"],
    degrees: ["Computer Science", "Software Engineering"],
    phases: [
      ["Foundations", ["One language well: Python, JavaScript (Node), Java, C# or Go", "Command line and Linux basics", "Git and GitHub", "How HTTP and the web work"]],
      ["Core skills", ["Build REST APIs with a framework (FastAPI, Express, Spring, ASP.NET)", "SQL and relational databases (PostgreSQL)", "Authentication and security basics (OWASP Top 10)", "Data structures and algorithms basics"]],
      ["Build projects", ["Task manager API with login and a database", "URL shortener with caching (Redis)", "Background job worker that sends emails", "Deploy one project to the cloud with Docker"]],
      ["Job ready", ["Automated tests and CI with GitHub Actions", "System design basics: scaling, queues, caching", "Write clear READMEs and API docs", "Practise coding interviews"]]
    ],
    certs: ["Not required", "Cloud certificate (AWS Cloud Practitioner or Azure AZ-900) is a nice bonus"],
    resources: [
      { n: "CS50x (Harvard, free)", u: "https://cs50.harvard.edu/x/" },
      { n: "roadmap.sh: Backend", u: "https://roadmap.sh/backend" },
      { n: "freeCodeCamp", u: "https://www.freecodecamp.org" },
      { n: "PostgreSQL Tutorial", u: "https://www.postgresql.org/docs/current/tutorial.html" }
    ],
    outlook: "Steady demand, especially for people who can also handle deployment and cloud."
  },
  {
    id: "mobile", title: "Mobile App Developer", icon: "📱", cat: "build",
    blurb: "Builds apps for iPhone and Android phones and tablets.",
    traits: { build_ui: 3, design: 1, logic: 1, games: 1 }, code: 3, math: 1, style: ["team", "solo"], months: 10,
    entry: ["Junior iOS Developer", "Junior Android Developer", "Flutter / React Native Developer"],
    degrees: ["Computer Science", "Software Engineering"],
    phases: [
      ["Foundations", ["Pick a path: Swift (iOS), Kotlin (Android) or cross-platform (Flutter, React Native)", "Programming basics in that language", "Git and GitHub", "Mobile design basics: screens, navigation, touch targets"]],
      ["Core skills", ["UI framework: SwiftUI, Jetpack Compose or Flutter widgets", "Calling APIs and storing data on the device", "App state management", "Push notifications and permissions"]],
      ["Build projects", ["Habit tracker with local storage", "News or recipe app using a public API", "App with sign-in using Firebase or Supabase", "Publish one app to the App Store or Google Play"]],
      ["Job ready", ["Unit and UI tests", "App store listing, screenshots and privacy policy", "Performance and battery basics", "Portfolio with app store links and demo videos"]]
    ],
    certs: ["Not required: a published app is the best proof", "Associate Android Developer (Google), optional"],
    resources: [
      { n: "Apple SwiftUI tutorials", u: "https://developer.apple.com/tutorials/swiftui" },
      { n: "Android Basics with Compose", u: "https://developer.android.com/courses" },
      { n: "Flutter docs", u: "https://docs.flutter.dev" },
      { n: "roadmap.sh: Android", u: "https://roadmap.sh/android" }
    ],
    outlook: "A published app with real users beats any certificate."
  },
  {
    id: "data-analyst", title: "Data Analyst", icon: "📊", cat: "data",
    blurb: "Turns messy data into charts, dashboards and answers that help people make decisions.",
    traits: { data: 3, business: 2, logic: 1 }, code: 1, math: 2, style: ["team", "client"], months: 6,
    entry: ["Junior Data Analyst", "Reporting Analyst", "BI Analyst"],
    degrees: ["Data Science", "Statistics", "Business Analytics", "Any degree plus data skills"],
    phases: [
      ["Foundations", ["Excel: formulas, pivot tables, lookups", "Basic statistics: averages, spread, correlation", "Asking good business questions", "Data cleaning basics"]],
      ["Core skills", ["SQL: joins, grouping, window functions", "Power BI or Tableau dashboards", "Python or R for analysis (pandas)", "Data storytelling: choosing the right chart"]],
      ["Build projects", ["Dashboard from public government data", "SQL analysis of a real dataset (sales, housing, sport)", "Python notebook that cleans and explores messy data", "Write a short report with recommendations"]],
      ["Job ready", ["Portfolio on GitHub with clear write-ups", "Practise SQL interview questions", "Learn your target industry's key metrics", "Present one project out loud"]]
    ],
    certs: ["Microsoft PL-300 (Power BI Data Analyst)", "Google Data Analytics certificate (Coursera)", "Tableau Desktop Specialist"],
    resources: [
      { n: "Kaggle Learn (free)", u: "https://www.kaggle.com/learn" },
      { n: "Microsoft Learn: Power BI", u: "https://learn.microsoft.com/training/powerplatform/power-bi" },
      { n: "SQLBolt", u: "https://sqlbolt.com" },
      { n: "roadmap.sh: Data Analyst", u: "https://roadmap.sh/data-analyst" }
    ],
    outlook: "One of the most accessible ways into tech, and a great fit for career changers with domain knowledge."
  },
  {
    id: "data-scientist", title: "Data Scientist", icon: "🔬", cat: "data",
    blurb: "Uses statistics and machine learning to find patterns and make predictions from data.",
    traits: { data: 3, ai: 2, logic: 2 }, code: 2, math: 3, style: ["solo", "team"], months: 14,
    entry: ["Junior Data Scientist", "Data Analyst (step in)", "Research Assistant"],
    degrees: ["Statistics", "Mathematics", "Data Science", "Computer Science"],
    phases: [
      ["Foundations", ["Python: pandas, NumPy, plotting", "Statistics and probability", "Linear algebra and calculus basics", "SQL"]],
      ["Core skills", ["Machine learning with scikit-learn", "Experiment design and A/B testing", "Feature engineering and model evaluation", "Communicating results to non-technical people"]],
      ["Build projects", ["Prediction model on a public dataset, explained end to end", "A/B test analysis write-up", "Kaggle competition entry", "Small app that serves a model (Streamlit)"]],
      ["Job ready", ["Portfolio with clear business framing", "Statistics and ML interview practice", "Basic cloud and deployment knowledge", "Consider starting as a data analyst"]]
    ],
    certs: ["Not usually required: degrees and projects carry more weight", "IBM Data Science certificate (Coursera), optional"],
    resources: [
      { n: "Kaggle Learn", u: "https://www.kaggle.com/learn" },
      { n: "StatQuest (YouTube)", u: "https://www.youtube.com/@statquest" },
      { n: "scikit-learn tutorials", u: "https://scikit-learn.org/stable/tutorial/index.html" },
      { n: "roadmap.sh: AI & Data Scientist", u: "https://roadmap.sh/ai-data-scientist" }
    ],
    outlook: "Many employers expect a degree in a quantitative field. Starting as an analyst is a common route in."
  },
  {
    id: "ml-engineer", title: "Machine Learning Engineer", icon: "🧠", cat: "data",
    blurb: "Builds, trains and runs machine learning models in real products at scale.",
    traits: { ai: 3, data: 2, logic: 2, infra: 1 }, code: 3, math: 3, style: ["solo", "team"], months: 18,
    entry: ["Junior ML Engineer", "Software Engineer (ML team)", "MLOps Engineer"],
    degrees: ["Computer Science", "Mathematics", "Electrical Engineering"],
    phases: [
      ["Foundations", ["Strong Python and software engineering habits", "Linear algebra, calculus, probability", "Classic ML with scikit-learn", "Git, Linux, Docker"]],
      ["Core skills", ["Deep learning with PyTorch", "Training, tuning and evaluating models", "MLOps: pipelines, model registry, monitoring", "Working with GPUs and cloud ML services"]],
      ["Build projects", ["Image or text classifier trained from scratch", "Fine-tune an open model and compare results", "End-to-end pipeline: data → train → deploy → monitor", "Reproduce a result from a research paper"]],
      ["Job ready", ["Write up projects like short papers", "ML system design interview practice", "Coding interview practice", "Join open-source ML projects"]]
    ],
    certs: ["AWS Certified Machine Learning Engineer – Associate", "Google Cloud Professional Machine Learning Engineer"],
    resources: [
      { n: "fast.ai Practical Deep Learning", u: "https://course.fast.ai" },
      { n: "PyTorch tutorials", u: "https://pytorch.org/tutorials/" },
      { n: "Made With ML", u: "https://madewithml.com" },
      { n: "roadmap.sh: MLOps", u: "https://roadmap.sh/mlops" }
    ],
    outlook: "High pay and high bar. Usually reached after a few years as a software engineer or data scientist."
  },
  {
    id: "ai-engineer", title: "AI Engineer (LLM Apps)", icon: "🤖", cat: "data",
    blurb: "Builds products on top of large language models: chatbots, agents, search and automation.",
    traits: { ai: 3, build_ui: 2, logic: 2 }, code: 3, math: 1, style: ["team", "solo"], months: 10,
    entry: ["AI Engineer", "Software Engineer (AI features)", "Automation Developer"],
    degrees: ["Computer Science", "Software Engineering", "Self-taught with strong projects"],
    phases: [
      ["Foundations", ["Python or TypeScript", "APIs, JSON and web basics", "Git and GitHub", "How LLMs work at a high level: tokens, context, limits"]],
      ["Core skills", ["Calling model APIs and writing good prompts", "Retrieval (RAG): embeddings and vector databases", "Tool use and agent workflows", "Evaluating outputs, cost and safety"]],
      ["Build projects", ["Chatbot that answers questions from your own documents", "Agent that completes a multi-step task with tools", "Evaluation suite that scores your app's answers", "Ship one AI feature inside a real web app"]],
      ["Job ready", ["Write about what worked and what didn't", "Learn deployment and monitoring basics", "Understand privacy and responsible AI", "Show live demos, not just code"]]
    ],
    certs: ["Not required: the field moves fast, so shipped projects matter most"],
    resources: [
      { n: "roadmap.sh: AI Engineer", u: "https://roadmap.sh/ai-engineer" },
      { n: "Anthropic docs", u: "https://docs.claude.com" },
      { n: "Hugging Face Learn", u: "https://huggingface.co/learn" },
      { n: "DeepLearning.AI short courses", u: "https://www.deeplearning.ai/short-courses/" }
    ],
    outlook: "One of the fastest-growing roles. Tools change quickly, so keep learning."
  },
  {
    id: "soc-analyst", title: "Cybersecurity Analyst (SOC)", icon: "🛡️", cat: "secure",
    blurb: "Watches for attacks, investigates alerts and helps protect an organisation's systems.",
    traits: { security: 3, infra: 1, logic: 1 }, code: 1, math: 1, style: ["team"], months: 8,
    entry: ["SOC Analyst (Tier 1)", "Security Analyst", "IT Support with security duties"],
    degrees: ["Cybersecurity", "Information Technology", "Computer Science"],
    phases: [
      ["Foundations", ["Networking basics: IP, DNS, ports, TCP/UDP", "Windows and Linux basics", "Common attacks: phishing, malware, ransomware", "Security principles: CIA triad, least privilege"]],
      ["Core skills", ["SIEM tools: Microsoft Sentinel, Splunk or Elastic", "Reading logs and investigating alerts", "Incident response steps", "Frameworks: MITRE ATT&CK, NIST, Essential Eight (AU)"]],
      ["Build projects", ["Home lab with a SIEM collecting logs", "Write up three TryHackMe SOC rooms", "Phishing email analysis report", "Simple detection rule for a common attack"]],
      ["Job ready", ["CompTIA Security+ or equivalent", "Blog your lab and investigations", "Practise explaining an incident clearly", "Look at government and MSSP graduate programs"]]
    ],
    certs: ["CompTIA Security+", "Microsoft SC-200 (Security Operations Analyst)", "ISC2 Certified in Cybersecurity (CC)"],
    resources: [
      { n: "TryHackMe: SOC Level 1", u: "https://tryhackme.com" },
      { n: "Blue Team Labs Online", u: "https://blueteamlabs.online" },
      { n: "Microsoft Learn: Security", u: "https://learn.microsoft.com/training/browse/?terms=security" },
      { n: "roadmap.sh: Cyber Security", u: "https://roadmap.sh/cyber-security" }
    ],
    outlook: "Strong demand worldwide. Some government roles need citizenship or security clearance."
  },
  {
    id: "pentester", title: "Penetration Tester (Ethical Hacker)", icon: "🕵️", cat: "secure",
    blurb: "Gets paid to legally hack systems and report weaknesses before criminals find them.",
    traits: { security: 3, logic: 2, infra: 1 }, code: 2, math: 1, style: ["solo", "client"], months: 14,
    entry: ["Junior Penetration Tester", "Security Consultant", "SOC Analyst (common first step)"],
    degrees: ["Cybersecurity", "Computer Science", "Self-taught with certs"],
    phases: [
      ["Foundations", ["Networking and Linux, deeply", "Python or Bash scripting", "How web apps work: HTTP, cookies, sessions", "Legal and ethical rules of testing"]],
      ["Core skills", ["Web app testing: OWASP Top 10, Burp Suite", "Network testing: Nmap, Metasploit", "Privilege escalation on Linux and Windows", "Active Directory attacks"]],
      ["Build projects", ["Root 30+ machines on Hack The Box or TryHackMe", "Professional-style report for one machine", "Capture the Flag (CTF) competitions", "Responsible bug bounty submission"]],
      ["Job ready", ["Hands-on cert: OSCP, PNPT or CPTS", "Write-ups blog", "Practise report writing and client calls", "Often start in SOC or IT, then move across"]]
    ],
    certs: ["OSCP (Offensive Security)", "PNPT (TCM Security)", "HTB CPTS", "CompTIA PenTest+"],
    resources: [
      { n: "Hack The Box Academy", u: "https://academy.hackthebox.com" },
      { n: "TryHackMe", u: "https://tryhackme.com" },
      { n: "PortSwigger Web Security Academy (free)", u: "https://portswigger.net/web-security" },
      { n: "OWASP Top 10", u: "https://owasp.org/www-project-top-ten/" }
    ],
    outlook: "Exciting but few true entry-level jobs. Most testers start in IT, SOC or development."
  },
  {
    id: "cloud-engineer", title: "Cloud Engineer", icon: "☁️", cat: "infra",
    blurb: "Builds and runs systems on AWS, Azure or Google Cloud.",
    traits: { infra: 3, logic: 1, security: 1 }, code: 2, math: 1, style: ["team"], months: 10,
    entry: ["Junior Cloud Engineer", "Cloud Support Associate", "Systems Administrator (step in)"],
    degrees: ["Information Technology", "Computer Science", "Self-taught with certs"],
    phases: [
      ["Foundations", ["Linux command line", "Networking: IP, subnets, DNS, load balancers", "Pick one cloud: AWS or Azure", "Cloud fundamentals cert (AWS Cloud Practitioner or AZ-900)"]],
      ["Core skills", ["Compute, storage, databases and IAM", "Infrastructure as Code: Terraform", "Scripting: Python, Bash or PowerShell", "Cost control and security basics"]],
      ["Build projects", ["Host a static website with HTTPS and a CDN", "Deploy a 3-tier app with Terraform", "Serverless API (Lambda or Azure Functions)", "Cloud Resume Challenge"]],
      ["Job ready", ["Associate cert: AWS Solutions Architect or AZ-104", "Diagrams of your projects", "Docker and Kubernetes basics", "Practise explaining design trade-offs"]]
    ],
    certs: ["AWS Certified Cloud Practitioner → Solutions Architect – Associate", "Microsoft AZ-900 → AZ-104", "Google Associate Cloud Engineer"],
    resources: [
      { n: "AWS Skill Builder", u: "https://skillbuilder.aws" },
      { n: "Microsoft Learn: Azure", u: "https://learn.microsoft.com/training/azure/" },
      { n: "The Cloud Resume Challenge", u: "https://cloudresumechallenge.dev" },
      { n: "roadmap.sh: AWS", u: "https://roadmap.sh/aws" }
    ],
    outlook: "Strong demand. Certificates carry real weight here, alongside hands-on projects."
  },
  {
    id: "devops", title: "DevOps / Site Reliability Engineer", icon: "🔁", cat: "infra",
    blurb: "Automates how software is built, tested and released, and keeps it running reliably.",
    traits: { infra: 3, logic: 2, quality: 1 }, code: 2, math: 1, style: ["team"], months: 14,
    entry: ["Junior DevOps Engineer", "Build / Release Engineer", "Systems Administrator (step in)"],
    degrees: ["Computer Science", "Information Technology"],
    phases: [
      ["Foundations", ["Linux, deeply", "Git and branching workflows", "Scripting: Bash and Python", "Networking basics"]],
      ["Core skills", ["CI/CD: GitHub Actions or GitLab CI", "Docker and Kubernetes", "Terraform and Ansible", "Monitoring: Prometheus, Grafana, logs and alerts"]],
      ["Build projects", ["CI/CD pipeline that tests and deploys an app", "Kubernetes cluster running a multi-service app", "Monitoring dashboard with alerts", "Home lab or self-hosted services"]],
      ["Job ready", ["Cloud associate cert or CKA", "Write incident postmortems for your lab", "Learn SRE ideas: SLOs, error budgets", "Often reached from sysadmin or developer roles"]]
    ],
    certs: ["CKA (Certified Kubernetes Administrator)", "HashiCorp Terraform Associate", "AWS DevOps Engineer or Azure AZ-400"],
    resources: [
      { n: "roadmap.sh: DevOps", u: "https://roadmap.sh/devops" },
      { n: "Kubernetes tutorials", u: "https://kubernetes.io/docs/tutorials/" },
      { n: "Google SRE books (free)", u: "https://sre.google/books/" },
      { n: "Terraform tutorials", u: "https://developer.hashicorp.com/terraform/tutorials" }
    ],
    outlook: "Rarely a first job. IT support → sysadmin → DevOps is a very common path."
  },
  {
    id: "it-support", title: "IT Support → Systems Administrator", icon: "🛠️", cat: "infra",
    blurb: "Helps people fix tech problems, then grows into running an organisation's servers and systems.",
    traits: { infra: 2, people: 2, hardware: 1, quality: 1 }, code: 0, math: 1, style: ["client", "team"], months: 4,
    entry: ["Service Desk Analyst", "IT Support Technician", "Junior Systems Administrator"],
    degrees: ["Certificate IV / Diploma in IT (AU)", "Information Technology", "Not required"],
    phases: [
      ["Foundations", ["Hardware, Windows and macOS troubleshooting", "Networking basics: Wi-Fi, IP, DNS, DHCP", "Ticketing and great customer service", "Microsoft 365 basics"]],
      ["Core skills", ["Active Directory and Entra ID (Azure AD)", "Intune / device management", "PowerShell scripting basics", "Backups, patching and documentation"]],
      ["Build projects", ["Home lab: Windows Server domain with users and policies", "Self-hosted services on an old PC (Linux)", "PowerShell script that automates a boring task", "Write a knowledge base article"]],
      ["Job ready", ["CompTIA A+ (or Network+)", "Microsoft MD-102 or MS-102", "Highlight customer service experience on your CV", "Apply to service desk and MSP roles"]]
    ],
    certs: ["CompTIA A+", "CompTIA Network+", "Microsoft MD-102 (Endpoint Administrator)", "Google IT Support certificate"],
    resources: [
      { n: "Professor Messer (free A+/Net+)", u: "https://www.professormesser.com" },
      { n: "Microsoft Learn", u: "https://learn.microsoft.com/training/" },
      { n: "Linux Journey", u: "https://linuxjourney.com" },
      { n: "r/homelab", u: "https://www.reddit.com/r/homelab/" }
    ],
    outlook: "The fastest door into tech. From here you can move into cloud, security, networking or DevOps."
  },
  {
    id: "network-engineer", title: "Network Engineer", icon: "🌐", cat: "infra",
    blurb: "Designs and maintains the networks that connect offices, data centres and the internet.",
    traits: { infra: 3, hardware: 1, security: 1 }, code: 1, math: 2, style: ["team"], months: 9,
    entry: ["Network Support Technician", "NOC Engineer", "Junior Network Engineer"],
    degrees: ["Networking / Telecommunications", "Information Technology"],
    phases: [
      ["Foundations", ["OSI model, TCP/IP, subnetting", "Switching and VLANs", "Routing basics", "Cisco Packet Tracer"]],
      ["Core skills", ["Routing protocols: OSPF, BGP basics", "Firewalls and VPNs", "Wireless networking", "Network automation with Python"]],
      ["Build projects", ["Multi-site network in Packet Tracer or GNS3", "Home lab with VLANs and a firewall (pfSense/OPNsense)", "Python script that backs up device configs", "Network diagram and documentation set"]],
      ["Job ready", ["Cisco CCNA", "Learn cloud networking (VPCs, peering)", "Start in a NOC or support role", "Practise troubleshooting scenarios"]]
    ],
    certs: ["Cisco CCNA", "CompTIA Network+", "Juniper JNCIA", "Fortinet NSE"],
    resources: [
      { n: "Cisco Networking Academy", u: "https://www.netacad.com" },
      { n: "Jeremy's IT Lab (free CCNA)", u: "https://www.youtube.com/@JeremysITLab" },
      { n: "Professor Messer Network+", u: "https://www.professormesser.com" },
      { n: "GNS3", u: "https://www.gns3.com" }
    ],
    outlook: "Steady, practical career. Adding cloud and automation skills keeps you in demand."
  },
  {
    id: "ux-designer", title: "UX / UI Designer", icon: "🎨", cat: "design",
    blurb: "Researches what users need and designs screens that are easy and pleasant to use.",
    traits: { design: 3, people: 2, build_ui: 1, writing: 1 }, code: 0, math: 1, style: ["team", "client"], months: 8,
    entry: ["Junior UX Designer", "UI Designer", "Product Designer (Junior)"],
    degrees: ["Design", "Human-Computer Interaction", "Psychology", "Any degree plus a portfolio"],
    phases: [
      ["Foundations", ["Design basics: layout, type, colour, spacing", "Figma", "UX principles and common laws (Fitts, Hick)", "Accessibility basics"]],
      ["Core skills", ["User research: interviews and surveys", "Wireframes, prototypes and user flows", "Usability testing", "Design systems and components"]],
      ["Build projects", ["Redesign a real app's frustrating flow (case study)", "Design a mobile app from research to prototype", "Run a usability test with 5 people", "Volunteer for a non-profit or local business"]],
      ["Job ready", ["Portfolio with 3 case studies showing your process", "Learn basic HTML/CSS to talk with developers", "Practise presenting your work", "Get feedback from designers (ADPList)"]]
    ],
    certs: ["Not required: the portfolio decides", "Google UX Design certificate (Coursera), optional"],
    resources: [
      { n: "Figma Help Center", u: "https://help.figma.com" },
      { n: "Laws of UX", u: "https://lawsofux.com" },
      { n: "Nielsen Norman Group articles", u: "https://www.nngroup.com/articles/" },
      { n: "roadmap.sh: UX Design", u: "https://roadmap.sh/ux-design" }
    ],
    outlook: "Competitive at junior level. Case studies that show your thinking matter more than pretty screens."
  },
  {
    id: "product-manager", title: "Product Manager", icon: "🧩", cat: "design",
    blurb: "Decides what a team builds and why, balancing users, business goals and technology.",
    traits: { people: 3, business: 3, design: 1, data: 1 }, code: 0, math: 1, style: ["team", "client"], months: 12,
    entry: ["Associate Product Manager", "Product Owner", "Business Analyst (step in)"],
    degrees: ["Business", "Computer Science", "Any degree plus experience"],
    phases: [
      ["Foundations", ["How software is built: Agile, Scrum, sprints", "Basic tech literacy: APIs, databases, the cloud", "Customer interviews", "Writing clear requirements and user stories"]],
      ["Core skills", ["Prioritisation frameworks (RICE, impact vs effort)", "Product metrics and analytics", "Roadmaps and stakeholder management", "Running experiments"]],
      ["Build projects", ["Product teardown of an app you use", "Write a full spec for a new feature", "Build a small no-code product and get 10 users", "Analyse a product's funnel with sample data"]],
      ["Job ready", ["Product case interview practice", "Move internally from support, sales, BA or dev", "Show outcomes you drove, with numbers", "Network with PMs"]]
    ],
    certs: ["Professional Scrum Product Owner (PSPO I)", "Certified Scrum Product Owner (CSPO)"],
    resources: [
      { n: "roadmap.sh: Product Manager", u: "https://roadmap.sh/product-manager" },
      { n: "Lenny's Newsletter", u: "https://www.lennysnewsletter.com" },
      { n: "Scrum Guide (free)", u: "https://scrumguides.org" },
      { n: "Book: Inspired by Marty Cagan", u: "" }
    ],
    outlook: "Hard to get as a first job. Most PMs move in from another role inside a tech company."
  },
  {
    id: "qa-engineer", title: "QA / Test Automation Engineer", icon: "✅", cat: "build",
    blurb: "Makes sure software works before users see it, increasingly by writing automated tests.",
    traits: { quality: 3, logic: 2, build_ui: 1 }, code: 2, math: 1, style: ["team"], months: 6,
    entry: ["QA Tester", "Junior Test Analyst", "Junior Automation Engineer"],
    degrees: ["Information Technology", "Not required"],
    phases: [
      ["Foundations", ["Testing basics: test cases, bug reports, test plans", "How web apps work", "Exploratory testing", "Agile and Jira"]],
      ["Core skills", ["JavaScript/TypeScript or Python", "UI automation with Playwright or Cypress", "API testing with Postman", "Running tests in CI"]],
      ["Build projects", ["Automated test suite for a demo shop site", "API test collection with assertions", "Tests running on every push with GitHub Actions", "Bug report portfolio from a public beta"]],
      ["Job ready", ["ISTQB Foundation (common in Europe and AU)", "Show test reports and coverage", "Learn performance testing basics (k6)", "Apply for tester and automation roles"]]
    ],
    certs: ["ISTQB Certified Tester Foundation Level", "ISTQB Test Automation Engineer"],
    resources: [
      { n: "Playwright docs", u: "https://playwright.dev" },
      { n: "Ministry of Testing", u: "https://www.ministryoftesting.com" },
      { n: "Test Automation University (free)", u: "https://testautomationu.applitools.com" },
      { n: "roadmap.sh: QA", u: "https://roadmap.sh/qa" }
    ],
    outlook: "Manual-only testing is shrinking. Automation skills are what employers ask for."
  },
  {
    id: "game-dev", title: "Game Developer", icon: "🎮", cat: "build",
    blurb: "Programs gameplay, graphics and systems for video games.",
    traits: { games: 3, logic: 2, build_ui: 1, design: 1 }, code: 3, math: 2, style: ["team", "solo"], months: 14,
    entry: ["Junior Gameplay Programmer", "Indie Developer", "QA Tester (games)"],
    degrees: ["Game Development", "Computer Science"],
    phases: [
      ["Foundations", ["Pick an engine: Unity (C#), Unreal (C++/Blueprints) or Godot", "Programming basics in that language", "Vectors and basic game maths", "Git for game projects"]],
      ["Core skills", ["Game loop, physics and collisions", "Player input, cameras and UI", "Animation and audio basics", "Optimisation and profiling"]],
      ["Build projects", ["Clone a classic (Pong, Flappy Bird, Breakout)", "Finish and publish a small game on itch.io", "Enter a game jam (Ludum Dare, GMTK)", "Polished vertical slice of a bigger idea"]],
      ["Job ready", ["Portfolio with playable builds and videos", "Specialise: gameplay, tools, graphics or AI", "Team up with artists in jams", "Be ready for a very competitive market"]]
    ],
    certs: ["Not required: playable games are what studios check", "Unity Certified User / Associate, optional"],
    resources: [
      { n: "Unity Learn", u: "https://learn.unity.com" },
      { n: "Godot docs", u: "https://docs.godotengine.org" },
      { n: "Unreal Engine learning", u: "https://dev.epicgames.com/community/unreal-engine/learning" },
      { n: "roadmap.sh: Game Developer", u: "https://roadmap.sh/game-developer" }
    ],
    outlook: "Fun but very competitive, with lower pay than other software jobs. Finishing games is everything."
  },
  {
    id: "embedded", title: "Embedded / IoT Engineer", icon: "🔌", cat: "build",
    blurb: "Writes the software that runs inside devices: wearables, cars, drones, smart home kit.",
    traits: { hardware: 3, logic: 2 }, code: 3, math: 2, style: ["solo", "team"], months: 14,
    entry: ["Junior Embedded Engineer", "Firmware Engineer", "IoT Developer"],
    degrees: ["Electrical / Electronic Engineering", "Computer Engineering", "Mechatronics"],
    phases: [
      ["Foundations", ["C programming", "Electronics basics: voltage, current, circuits", "Arduino and Raspberry Pi", "Reading datasheets"]],
      ["Core skills", ["Microcontrollers (STM32, ESP32)", "Protocols: I2C, SPI, UART", "Real-time operating systems (FreeRTOS)", "Debugging with a scope and logic analyser"]],
      ["Build projects", ["Weather station that sends data over Wi-Fi", "Robot or drone controller", "Low-power sensor device on a battery", "Firmware that updates over the air"]],
      ["Job ready", ["Document builds with photos and schematics", "Learn embedded Linux or Rust basics", "Practise C interview questions", "Look at automotive, medical and defence companies"]]
    ],
    certs: ["Not usually required: an engineering degree is common"],
    resources: [
      { n: "Arduino docs", u: "https://docs.arduino.cc" },
      { n: "Raspberry Pi documentation", u: "https://www.raspberrypi.com/documentation/" },
      { n: "ESP32 docs (Espressif)", u: "https://docs.espressif.com" },
      { n: "Interrupt blog (Memfault)", u: "https://interrupt.memfault.com" }
    ],
    outlook: "Fewer people choose this path, so good embedded engineers are hard to find."
  },
  {
    id: "tech-writer", title: "Technical Writer", icon: "✍️", cat: "bridge",
    blurb: "Writes the guides, docs and help articles that explain how technology works.",
    traits: { writing: 3, people: 1, logic: 1 }, code: 1, math: 1, style: ["solo", "team"], months: 5,
    entry: ["Junior Technical Writer", "Documentation Specialist", "Content Developer"],
    degrees: ["English / Communications", "Any degree plus writing samples"],
    phases: [
      ["Foundations", ["Clear, plain-language writing", "Audience and task analysis", "Markdown and Git", "Style guides (Google, Microsoft)"]],
      ["Core skills", ["API documentation (OpenAPI)", "Docs-as-code tools: Docusaurus, MkDocs", "Diagrams and screenshots", "Basic coding to test what you document"]],
      ["Build projects", ["Rewrite a confusing README for an open-source project", "Write a getting-started tutorial for a tool you use", "Document a public API end to end", "Contribute to open-source docs"]],
      ["Job ready", ["Portfolio site with 4–5 varied samples", "Join Write the Docs community", "Learn a doc tool used by your target employers", "Practise writing tests (common in interviews)"]]
    ],
    certs: ["Not required: writing samples decide", "Google Technical Writing courses (free)"],
    resources: [
      { n: "Google Technical Writing courses", u: "https://developers.google.com/tech-writing" },
      { n: "Write the Docs", u: "https://www.writethedocs.org" },
      { n: "Diátaxis framework", u: "https://diataxis.fr" },
      { n: "roadmap.sh: Technical Writer", u: "https://roadmap.sh/technical-writer" }
    ],
    outlook: "Great for strong writers. People who can also read code and test APIs earn more."
  },
  {
    id: "business-analyst", title: "Business Analyst", icon: "📋", cat: "bridge",
    blurb: "Works out what a business needs from technology and translates it for the tech team.",
    traits: { business: 3, people: 2, data: 2 }, code: 0, math: 2, style: ["client", "team"], months: 6,
    entry: ["Junior Business Analyst", "Systems Analyst", "Process Analyst"],
    degrees: ["Business / Commerce", "Information Systems", "Any degree plus domain experience"],
    phases: [
      ["Foundations", ["Requirements gathering and stakeholder interviews", "Process mapping (BPMN)", "Excel and basic SQL", "Agile and user stories"]],
      ["Core skills", ["Writing business requirements and acceptance criteria", "Gap analysis and solution options", "Data analysis and dashboards", "Workshops and presenting"]],
      ["Build projects", ["Map and improve a real process from your job", "Requirements document for a system change", "Dashboard showing a business problem", "Case study of an ERP or CRM rollout"]],
      ["Job ready", ["ECBA or CCBA (IIBA)", "Show business outcomes on your CV", "Use your industry background as a strength", "Look for internal moves into project teams"]]
    ],
    certs: ["IIBA ECBA (entry) or CCBA", "PSPO I or Agile BA certifications", "Microsoft PL-300 (if data-heavy)"],
    resources: [
      { n: "IIBA", u: "https://www.iiba.org" },
      { n: "BPMN quick guide", u: "https://www.bpmn.org" },
      { n: "SQLBolt", u: "https://sqlbolt.com" },
      { n: "Microsoft Learn: Power BI", u: "https://learn.microsoft.com/training/powerplatform/power-bi" }
    ],
    outlook: "A strong move for career changers: your industry knowledge is exactly what employers want."
  },
  {
    id: "solutions-engineer", title: "Solutions Engineer / Tech Sales", icon: "🤝", cat: "bridge",
    blurb: "Shows customers how a tech product solves their problem, mixing technical skill with people skills.",
    traits: { people: 3, business: 2, infra: 1, build_ui: 1 }, code: 1, math: 1, style: ["client"], months: 10,
    entry: ["Sales Development Rep (tech)", "Associate Solutions Engineer", "Customer Success Engineer"],
    degrees: ["Any degree", "Information Technology", "Business"],
    phases: [
      ["Foundations", ["Cloud and SaaS basics", "Presentation and storytelling", "How B2B sales works", "Listening and discovery questions"]],
      ["Core skills", ["Running product demos", "APIs, integrations and basic scripting", "Writing proposals and technical answers", "Learning one product deeply"]],
      ["Build projects", ["Record a 5-minute demo of a SaaS tool", "Build a small integration between two apps (Zapier or API)", "Write a solution proposal for a mock customer", "Teach a tool to a friend's business"]],
      ["Job ready", ["Vendor certs for your target product (AWS, Salesforce, Microsoft)", "Use customer-facing experience from past jobs", "Practise a live demo interview", "Network on LinkedIn with SEs"]]
    ],
    certs: ["AWS Cloud Practitioner or AZ-900", "Salesforce Administrator", "Vendor-specific certificates"],
    resources: [
      { n: "AWS Skill Builder", u: "https://skillbuilder.aws" },
      { n: "Salesforce Trailhead", u: "https://trailhead.salesforce.com" },
      { n: "PreSales Collective", u: "https://www.presalescollective.com" },
      { n: "Microsoft Learn", u: "https://learn.microsoft.com/training/" }
    ],
    outlook: "Well paid and less crowded. A great fit if you like tech and talking to people."
  }
];
