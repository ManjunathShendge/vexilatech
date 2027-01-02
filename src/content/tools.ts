/** Free tools under /tools. Each tool has its own page in app/tools/<slug>. */
export const tools = [
  {
    slug: "missed-lead-revenue-calculator",
    name: "Missed Lead Revenue Calculator",
    summary: "Estimate the revenue that unanswered or slow-followed enquiries may represent, with your own recovery assumptions.",
    category: "Lead follow-up",
    updated: "2027-01-02",
  },
] as const;

export const getTool = (slug: string) => tools.find((t) => t.slug === slug);
