"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type WorkItem = {
  slug: string;
  number: string;
  name: string;
  tagline: string;
  classification: string;
  industry: string;
  filters: string[];
  caseStudy: boolean;
  visual: React.ReactNode;
};

export function WorkGrid({ items, filters }: { items: WorkItem[]; filters: { id: string; label: string }[] }) {
  const [filter, setFilter] = useState("all");
  const reduce = useReducedMotion();
  const shown = filter === "all" ? items : items.filter((p) => p.filters.includes(filter));

  return (
    <>
      <div role="group" aria-label="Filter projects" className="mb-10 flex gap-2 overflow-x-auto scrollbar-none pb-1">
        {filters.map((f) => {
          const count = f.id === "all" ? items.length : items.filter((p) => p.filters.includes(f.id)).length;
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={cn(
                "inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-sm transition-colors",
                filter === f.id ? "border-lavender/40 bg-lavender/10 text-text" : "border-line text-text-2 hover:text-text",
              )}
            >
              {f.label}
              <span className="font-mono text-[10px] text-muted">{count}</span>
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {shown.length} projects
      </p>
      <motion.ul layout={!reduce} className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-6">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((p, i) => {
            const big = filter === "all" && i < 2;
            return (
              <motion.li
                key={p.slug}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? undefined : { opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className={cn(big ? "sm:col-span-2 lg:col-span-3" : "lg:col-span-2")}
              >
                <Link href={`/work/${p.slug}`} className="group block">
                  <div className={cn("relative overflow-hidden rounded-[1.25rem] border border-line", big ? "aspect-[16/10]" : "aspect-[4/3]")}>
                    <div className="size-full transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.035]">{p.visual}</div>
                    <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/55 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-text backdrop-blur">
                      {p.classification}
                    </span>
                    <span className="absolute bottom-4 right-4 grid size-11 translate-y-2 place-items-center rounded-full bg-text text-black opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      <ArrowUpRight className="size-4" />
                    </span>
                  </div>
                  <div className="mt-5 flex items-start justify-between gap-4">
                    <div>
                      <h2 className="font-display text-2xl tracking-tight text-text transition-colors group-hover:text-lavender">{p.name}</h2>
                      <p className="mt-1 text-text-2">{p.tagline}</p>
                    </div>
                    <span className="shrink-0 pt-1.5 font-mono text-[11px] text-muted">{p.number}</span>
                  </div>
                  <p className="mt-3 font-mono text-[11px] text-muted">
                    {p.industry}
                    {p.caseStudy && <span className="text-lavender/80"> · Full case study</span>}
                  </p>
                </Link>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </motion.ul>
    </>
  );
}
