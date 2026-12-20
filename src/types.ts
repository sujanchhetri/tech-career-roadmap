export type Trait =
  | "build_ui" | "logic" | "data" | "security" | "infra" | "design" | "ai"
  | "hardware" | "games" | "people" | "writing" | "business" | "quality";

export type CategoryId = "build" | "data" | "secure" | "infra" | "design" | "bridge";
export type WorkStyle = "solo" | "team" | "client";
export type Level = 0 | 1 | 2 | 3;
export type Stage = "school" | "uni-tech" | "uni-other" | "changer" | "in-tech" | "returning";
export type LearnStyle = "degree" | "self" | "certs" | "mix";

export interface Resource { n: string; u: string }

export interface Career {
  id: string;
  title: string;
  icon: string;
  cat: CategoryId;
  blurb: string;
  traits: Partial<Record<Trait, number>>;
  code: Level;
  math: Level;
  style: WorkStyle[];
  /** Months to job-ready from scratch at ~10 hours a week. */
  months: number;
  entry: string[];
  degrees: string[];
  phases: [string, string[]][];
  certs: string[];
  resources: Resource[];
  outlook: string;
}

export interface Route { n: string; d: string }

export interface Country {
  id: string;
  name: string;
  flag: string;
  hubs: string[];
  demand: string;
  routes: Route[];
  boards: string[];
  tips: string[];
  official: Resource;
}

export interface Answers {
  stage?: Stage;
  interests?: string[];
  day?: string;
  code?: string;
  math?: string;
  style?: WorkStyle;
  learn?: LearnStyle;
  hours?: string;
  country?: string;
}

export interface Option {
  v: string;
  icon: string;
  label: string;
  desc?: string;
  traits?: Partial<Record<Trait, number>>;
}

export interface Question {
  id: keyof Answers;
  type: "single" | "multi";
  max?: number;
  countries?: boolean;
  title: string;
  sub: string;
  options: Option[];
}

/** Shapes returned by the Rust engine. */
export interface Match {
  id: string;
  score: number;
  fit: number;
  topTraits: Trait[];
  styleFit: boolean;
  codeFit: boolean;
  mathFit: boolean;
}

export interface Plan {
  totalMonths: number;
  phases: [number, number][];
}
