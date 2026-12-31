import type { Category } from "./types";

export const categories: Category[] = [
  {
    id: "web",
    number: "01",
    name: "Web Design & Development",
    tagline: "Websites and web apps that load fast and hold up.",
    description:
      "Marketing sites, landing pages and full web applications — designed around what your visitors need to do, and built to stay quick as they grow.",
  },
  {
    id: "software",
    number: "02",
    name: "Business Software",
    tagline: "Software shaped around how your team actually works.",
    description:
      "CRMs, ERPs, internal tools and SaaS products with real authentication, clean data models and dashboards people want to open.",
  },
  {
    id: "ai",
    number: "03",
    name: "AI & Automation",
    tagline: "Assistants and agents connected to your own data.",
    description:
      "Chatbots, task-specific bots, autonomous agents and multi-agent platforms that answer from your knowledge, call your tools and hand off to people when it matters.",
  },
  {
    id: "growth",
    number: "04",
    name: "Digital Marketing & Growth",
    tagline: "Get found in search, in AI answers and in the feed.",
    description:
      "Technical and content SEO, generative engine optimisation and social media marketing — measured against the enquiries they bring in.",
  },
];

export const categoryById = Object.fromEntries(categories.map((c) => [c.id, c])) as Record<
  Category["id"],
  Category
>;
