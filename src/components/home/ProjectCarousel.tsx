"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, useReducedMotion, type PanInfo } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type CarouselItem = {
  slug: string;
  number: string;
  name: string;
  summary: string;
  classification: string;
  industry: string;
  stack: string[];
  visual: React.ReactNode;
};

const spring = { type: "spring" as const, stiffness: 220, damping: 30, mass: 0.9 };

/** Curved, perspective project carousel: centre card active, neighbours angled and faded. */
export function ProjectCarousel({ items }: { items: CarouselItem[] }) {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const n = items.length;
  const go = (d: number) => setActive((a) => (a + d + n) % n);
  const current = items[active];

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -60 || info.velocity.x < -400) go(1);
    else if (info.offset.x > 60 || info.velocity.x > 400) go(-1);
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Selected projects"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
      className="relative focus-visible:outline-none"
    >
      <motion.div
        className="relative mx-auto h-[15rem] cursor-grab touch-pan-y select-none [perspective:1600px] active:cursor-grabbing xs:h-[18rem] sm:h-[24rem] lg:h-[30rem]"
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.15}
        onDragEnd={onDragEnd}
      >
        {items.map((it, i) => {
          let off = i - active;
          if (off > n / 2) off -= n;
          if (off < -n / 2) off += n;
          const abs = Math.abs(off);
          const visible = abs <= 2;
          return (
            <motion.div
              key={it.slug}
              aria-hidden={off !== 0}
              inert={off !== 0}
              className="absolute left-1/2 top-0 h-full w-[78vw] max-w-[44rem] -ml-[39vw] sm:-ml-[min(39vw,22rem)] [transform-style:preserve-3d]"
              initial={false}
              animate={{
                x: `${off * 62}%`,
                rotateY: reduce ? 0 : off * -22,
                z: reduce ? 0 : -abs * 140,
                scale: 1 - abs * 0.06,
                opacity: visible ? 1 - abs * 0.32 : 0,
              }}
              transition={reduce ? { duration: 0 } : spring}
              style={{ zIndex: 10 - abs, pointerEvents: visible ? "auto" : "none" }}
              onClick={() => off !== 0 && go(off)}
            >
              <div
                className={cn(
                  "relative size-full overflow-hidden rounded-[1.4rem] border transition-[border-color,box-shadow] duration-500",
                  off === 0
                    ? "border-lavender/30 shadow-[0_50px_100px_-30px_rgba(0,0,0,0.9),0_0_60px_-20px_rgba(139,92,246,0.45)]"
                    : "border-white/10",
                )}
              >
                <div className="pointer-events-none size-full">{it.visual}</div>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/50 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-text backdrop-blur">
                  {it.classification}
                </span>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      <div className="container-x mt-10 grid items-start gap-6 sm:grid-cols-[1fr_auto]">
        <div aria-live="polite" className="min-h-[7.5rem]">
          <motion.div key={current.slug} initial={reduce ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
            <p className="font-mono text-xs text-muted">
              {current.number} / {String(n).padStart(2, "0")} · {current.industry}
            </p>
            <h3 className="mt-2 font-display text-2xl tracking-tight text-text sm:text-3xl">
              <Link href={`/work/${current.slug}`} className="group inline-flex items-center gap-2 hover:text-lavender">
                {current.name}
                <ArrowUpRight aria-hidden className="size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </h3>
            <p className="mt-2 max-w-2xl text-text-2">{current.summary}</p>
            {current.stack.length > 0 && (
              <p className="mt-3 font-mono text-[11px] text-muted">{current.stack.join(" · ")}</p>
            )}
          </motion.div>
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => go(-1)} aria-label="Previous project" className="glass grid size-12 place-items-center rounded-full text-text transition-colors hover:bg-white/10">
            <ArrowLeft className="size-4" />
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Next project" className="glass grid size-12 place-items-center rounded-full text-text transition-colors hover:bg-white/10">
            <ArrowRight className="size-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
