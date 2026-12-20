import { COUNTRIES } from "./data/countries";
import type { LearnStyle, Question, Stage } from "./types";

export const QUESTIONS: Question[] = [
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

export const STAGE_NOTES: Record<Stage, { title: string; text: string }> = {
  school: { title: "Starting at school", text: "You have time on your side. Take maths and digital technology subjects if you can, try free courses in the holidays, and join coding clubs, hackathons or robotics teams. Your timeline assumes you learn alongside school." },
  "uni-tech": { title: "Studying IT already", text: "Your coursework covers a lot of the foundations. Focus on projects and internships: apply for summer internships and graduate programs early, and treat side projects as your proof." },
  "uni-other": { title: "Studying something else", text: "Your other field is an advantage: tech + health, finance, law or education is a powerful mix. Pick tech electives or a minor if you can, and aim for roles in your field's industry." },
  changer: { title: "Switching careers", text: "Lead with transferable skills: customer service, problem solving, domain knowledge. Look for hybrid roles in your current industry, and see whether your employer has internal tech roles you could move into." },
  "in-tech": { title: "Already in tech", text: "An internal move is usually the fastest route. Volunteer for projects that touch your target role, find a mentor in that team, and build a couple of focused projects to show the switch." },
  returning: { title: "Returning to work", text: "Look for returnship programs, which many large tech firms run for people coming back after a break. Refresh fundamentals first, and be upfront and confident about your gap." }
};

export const LEARN_NOTES: Record<LearnStyle, string> = {
  degree: "You prefer structured study. Look at degrees and diplomas in: ",
  self: "You prefer learning on your own. Start with the free resources below, and use projects to prove your skills.",
  certs: "You prefer certifications. The ones worth your time for this role are listed under Certifications below. Pair them with the projects in phase 3.",
  mix: "A mix works well: free resources to start, a certification to show employers, and projects to prove it."
};
