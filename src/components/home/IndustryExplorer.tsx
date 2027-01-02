"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export type IndustryItem = {
  slug: string;
  name: string;
  problems: string[];
  solutions: string[];
  services: { slug: string; name: string }[];
  preview: React.ReactNode;
};

export function IndustryExplorer({ items }: { items: IndustryItem[] }) {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const reduce = useReducedMotion();
  const it = items[active];

  return (
    <>
      <div className="hidden gap-12 lg:grid lg:grid-cols-[1fr_1.1fr]">
        <ul className="flex flex-col">
          {items.map((x, i) => (
            <li key={x.slug}>
              <button
                type="button"
                aria-pressed={i === active}
                onClick={() => setActive(i)}
                onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                onFocus={() => setActive(i)}
                className={cn(
                  "group flex w-full items-baseline gap-5 border-b border-line py-3 text-left transition-colors duration-300",
                  i === active ? "text-text" : "text-text-2/50 hover:text-text-2",
                )}
              >
                <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-display text-[clamp(1.6rem,2.6vw,2.4rem)] leading-tight tracking-[-0.035em]">
                  {i === active ? <span className="serif-i">{x.name}</span> : x.name}
                </span>
              </button>
            </li>
          ))}
        </ul>
        <div className="sticky top-24 h-fit">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={it.slug}
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="panel overflow-hidden"
              aria-live="polite"
            >
              <div aria-hidden className="flex justify-center border-b border-line bg-[radial-gradient(70%_80%_at_50%_0%,rgba(139,92,246,0.14),transparent)] px-8 pb-0 pt-8 [mask-image:linear-gradient(180deg,#000_75%,transparent)]">
                {it.preview}
              </div>
              <Detail it={it} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <ul className="flex flex-col gap-3 lg:hidden">
        {items.map((x, i) => (
          <li key={x.slug} className="panel overflow-hidden">
            <button
              type="button"
              aria-expanded={open === i}
              aria-controls={`ind-${x.slug}`}
              onClick={() => setOpen(open === i ? null : i)}
              className="flex min-h-16 w-full items-center gap-4 px-5 text-left"
            >
              <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
              <span className="font-display text-xl tracking-tight text-text">{x.name}</span>
              <ChevronDown aria-hidden className={cn("ml-auto size-4 text-text-2 transition-transform", open === i && "rotate-180")} />
            </button>
            <div id={`ind-${x.slug}`} hidden={open !== i}>
              <Detail it={x} />
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

function Detail({ it }: { it: IndustryItem }) {
  return (
    <div className="grid gap-6 p-5 sm:grid-cols-2 sm:p-7">
      <div>
        <p className="eyebrow mb-3">Common problems</p>
        <ul className="flex flex-col gap-2.5 text-[0.92rem] leading-relaxed text-text-2">
          {it.problems.map((p) => (
            <li key={p} className="border-l border-line-strong pl-3">
              {p}
            </li>
          ))}
        </ul>
      </div>
      <div>
        <p className="eyebrow mb-3">What we&rsquo;d build</p>
        <ul className="flex flex-col gap-2.5 text-[0.92rem] leading-relaxed text-text">
          {it.solutions.map((s) => (
            <li key={s} className="border-l border-lavender/50 pl-3">
              {s}
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-wrap gap-1.5 sm:col-span-2">
        {it.services.map((s) => (
          <Link
            key={s.slug}
            href={`/services/${s.slug}`}
            className="inline-flex min-h-9 items-center rounded-full border border-line px-3 text-xs text-text-2 transition-colors hover:border-lavender/40 hover:text-text"
          >
            {s.name}
          </Link>
        ))}
      </div>
      <Link href={`/industries/${it.slug}`} className="inline-flex min-h-10 items-center gap-1.5 text-sm text-lavender hover:text-text sm:col-span-2">
        {it.name}: workflows, questions and related work <ArrowUpRight aria-hidden className="size-3.5" />
      </Link>
    </div>
  );
}
