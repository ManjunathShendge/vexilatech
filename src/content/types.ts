export type CategoryId = "web" | "software" | "ai" | "growth";

/** Which hand-built interface illustration a service uses. */
export type PreviewKind =
  | "browser"
  | "webapp"
  | "landing"
  | "crm"
  | "erp"
  | "internal"
  | "saas"
  | "agentic"
  | "bot"
  | "chat"
  | "agent"
  | "seo"
  | "geo"
  | "social";

export type FAQ = { q: string; a: string };

export type Location = {
  slug: string;
  /** Short market name used in headings, e.g. "US" or "European". */
  market: string;
  name: string;
  seo: { title: string; description: string };
  hero: { eyebrow: string; title: string; italic: string; lede: string };
  /** Working-day comparison for the hero illustration. Hours are local 24h clock. */
  zones: { label: string; city: string; utcOffset: number; start: number; end: number; self?: boolean }[];
  overlapNote: string;
  working: { title: string; body: string }[];
  compliance: { eyebrow: string; title: string; italic: string; lede: string; items: { title: string; body: string }[] };
  services: string[];
  regionProjects: string[];
  moreProjects: string[];
  faqs: FAQ[];
};

export type Service = {
  slug: string;
  number: string; // "01".."14"
  category: CategoryId;
  name: string;
  /** Short name used in menus. */
  short: string;
  preview: PreviewKind;
  /** One sentence for cards, menus and the explorer. */
  summary: string;
  seo: { title: string; description: string };
  hero: {
    eyebrow: string;
    /** Headline; the part in `italic` is rendered in serif italic and must be a substring of `title`. */
    title: string;
    italic: string;
    lede: string;
  };
  problem: { heading: string; body: string; pains: string[] };
  overview: string[];
  /** Proposed sub-services from the brief; editable before publication. */
  deliverables: string[];
  features: { title: string; body: string }[];
  benefits: { title: string; body: string }[];
  useCases: { title: string; body: string }[];
  stack: string[];
  /** Service-specific notes for each step of the shared process. */
  process: { title: string; body: string }[];
  relatedProjects: string[]; // project slugs
  faqs: FAQ[];
  related: string[]; // service slugs
};

export type Category = {
  id: CategoryId;
  number: string;
  name: string;
  tagline: string;
  description: string;
};

export type ProjectClass = "Client work" | "Personal product" | "Academic project" | "Website build" | "Tool";

export type ProjectFilter = "websites" | "web-apps" | "saas" | "business" | "tools";

export type Project = {
  slug: string;
  number: string;
  name: string;
  tagline: string;
  industry: string;
  classification: ProjectClass;
  filters: ProjectFilter[];
  year?: string;
  summary: string;
  stack: string[];
  live?: { href: string; label: string };
  repo?: { href: string; label: string };
  /** Where the client is based, e.g. "London, UK". Client work only. */
  clientLocation?: string;
  /** Shown beside the classification, e.g. "Live · in daily use by agents and buyers". */
  liveNote?: string;
  /** Real screenshots from the shipped product. Empty = render a labelled concept visual. */
  images: { src: string; alt: string; caption: string }[];
  /** Verified bullet points from the portfolio. */
  highlights: string[];
  /** Long-form case study content. Only for projects with enough verified detail. */
  caseStudy?: {
    challenge: string;
    solution: string;
    design: string;
    architecture: { label: string; detail: string }[];
    features: string[];
    /** Full feature inventory, grouped by area. Rendered instead of `features` when present. */
    featureGroups?: { title: string; items: string[] }[];
    outcomes: string[];
  };
  services: string[]; // related service slugs
};

export type Industry = {
  slug: string;
  name: string;
  problems: string[];
  solutions: string[];
  services: string[];
  seo: { title: string; description: string };
  /** Opening paragraph for the industry page. */
  intro: string;
  /** A sensible first project and the question that decides whether it is the right one. */
  firstProject: { project: string; question: string };
  /** A proposed workflow, step by step. Illustrative, not a client case study. */
  workflow: { title: string; steps: string[] };
  /** Questions we ask in discovery before recommending a build. */
  discovery: string[];
  /** What to measure before and after launch. */
  measures: string[];
  /** Portfolio slugs that are genuinely related; their classification is shown beside them. */
  projects: string[];
  faqs: FAQ[];
};

export type PostBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "quote"; text: string }
  | { type: "code"; lang: string; code: string };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  /** Shorter search title and description when the headline or excerpt is too long for results pages. */
  seo?: { title: string; description: string };
  category: string;
  date: string; // ISO yyyy-mm-dd
  /** Set only when the article's substance changed (ISO yyyy-mm-dd). Drives dateModified and sitemap lastmod. */
  updated?: string;
  readingMinutes: number;
  /** Visual motif for the generated thumbnail. */
  motif: "migration" | "agents" | "geo";
  body: PostBlock[];
};
