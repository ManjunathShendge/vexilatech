"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check } from "lucide-react";
import { processSteps } from "@/content/process";
import { cn } from "@/lib/utils";

/** Sticky illustration on desktop that follows the step in view; plain vertical timeline on mobile. */
export function ProcessTimeline() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);
  const reduce = useReducedMotion();

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const step = processSteps[active];
  const progress = (active + 1) / processSteps.length;

  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
      <ol className="relative">
        <span aria-hidden className="absolute left-[0.95rem] top-2 bottom-2 w-px bg-line" />
        <span
          aria-hidden
          className="absolute left-[0.95rem] top-2 w-px origin-top bg-gradient-to-b from-lavender to-accent-2 transition-[height] duration-700 ease-[var(--ease-out)]"
          style={{ height: `calc(${progress * 100}% - 1rem)` }}
        />
        {processSteps.map((s, i) => (
          <li
            key={s.title}
            ref={(el) => {
              refs.current[i] = el;
            }}
            data-i={i}
            className="relative pb-14 pl-14 last:pb-0 lg:min-h-[15rem]"
          >
            <span
              className={cn(
                "absolute left-0 top-0 grid size-8 place-items-center rounded-full border font-mono text-[11px] transition-all duration-500",
                i <= active ? "border-lavender/60 bg-[#17122a] text-lavender shadow-[0_0_24px_-6px_rgba(139,92,246,0.8)]" : "border-line bg-bg text-muted",
              )}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className={cn("font-display text-2xl tracking-tight transition-colors duration-500 sm:text-[1.75rem]", i === active ? "text-text" : "text-text-2")}>
              {s.title}
            </h3>
            <p className="mt-2 text-text-2">{s.body}</p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted lg:hidden">{s.detail}</p>
          </li>
        ))}
      </ol>

      <div className="hidden lg:block">
        <div className="panel sticky top-28 overflow-hidden p-8" aria-hidden>
          <div className="mb-8 flex items-center justify-between">
            <p className="eyebrow">Step {String(active + 1).padStart(2, "0")} of 07</p>
            <div className="flex gap-1">
              {processSteps.map((_, i) => (
                <span key={i} className={cn("h-1 w-6 rounded-full transition-colors duration-500", i <= active ? "bg-lavender" : "bg-white/10")} />
              ))}
            </div>
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="font-display text-[2.6rem] leading-none tracking-[-0.04em] text-text">
                <span className="serif-i text-lavender">{step.title}</span>
              </p>
              <p className="mt-5 text-lg leading-relaxed text-text-2">{step.detail}</p>
              <ul className="mt-8 grid gap-2">
                {step.artefacts.map((a, i) => (
                  <motion.li
                    key={a}
                    initial={reduce ? false : { opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.12 + i * 0.08 }}
                    className="flex items-center gap-3 rounded-xl border border-line bg-white/[0.02] px-4 py-3 text-sm text-text"
                  >
                    <Check className="size-4 text-lavender" /> {a}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
          <div className="pointer-events-none absolute -bottom-24 -right-24 size-72 rounded-full bg-accent/15 blur-3xl" />
        </div>
      </div>
    </div>
  );
}
