"use client";

import Link from "next/link";
import { useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight, Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export type ExplorerItem = {
  slug: string;
  number: string;
  name: string;
  title: string;
  category: string;
  categoryId: string;
  summary: string;
  deliverables: string[];
  preview: React.ReactNode;
};

type Group = { id: string; name: string; number: string };

export function ServiceExplorerClient({ items, groups }: { items: ExplorerItem[]; groups: Group[] }) {
  const [active, setActive] = useState(0);
  const [openMobile, setOpenMobile] = useState<number | null>(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();
  const reduce = useReducedMotion();
  const item = items[active];

  const onKey = (e: React.KeyboardEvent, i: number) => {
    let next = i;
    if (e.key === "ArrowDown") next = (i + 1) % items.length;
    else if (e.key === "ArrowUp") next = (i - 1 + items.length) % items.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = items.length - 1;
    else return;
    e.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <>
      {/* Desktop: list + live preview */}
      <div className="hidden gap-10 lg:grid lg:grid-cols-[22rem_1fr] xl:grid-cols-[24rem_1fr]">
        <div role="tablist" aria-orientation="vertical" aria-label="Services" className="flex flex-col">
          {groups.map((g) => (
            <div key={g.id} className="mb-4" role="presentation">
              <p className="eyebrow mb-1.5 px-3" role="presentation">
                <span className="text-lavender/70">{g.number}</span> {g.name}
              </p>
              {items.map((it, i) =>
                it.categoryId !== g.id ? null : (
                  <button
                    key={it.slug}
                    ref={(el) => {
                      tabRefs.current[i] = el;
                    }}
                    role="tab"
                    id={`${baseId}-tab-${i}`}
                    aria-selected={i === active}
                    aria-controls={`${baseId}-panel`}
                    tabIndex={i === active ? 0 : -1}
                    onClick={() => setActive(i)}
                    onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                    onKeyDown={(e) => onKey(e, i)}
                    className={cn(
                      "group relative flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-left text-[0.95rem] transition-colors duration-200",
                      i === active ? "bg-white/[0.045] text-text" : "text-text-2 hover:text-text",
                    )}
                  >
                    {i === active && (
                      <motion.span
                        layoutId="explorer-active"
                        className="absolute inset-y-2 left-0 w-px bg-lavender"
                        transition={{ type: "spring", stiffness: 500, damping: 40 }}
                      />
                    )}
                    <span className="font-mono text-[11px] text-muted">{it.number}</span>
                    {it.name}
                    <ArrowRight
                      aria-hidden
                      className={cn("ml-auto size-3.5 transition-all", i === active ? "translate-x-0 opacity-100" : "-translate-x-1 opacity-0")}
                    />
                  </button>
                ),
              )}
            </div>
          ))}
        </div>

        <div
          id={`${baseId}-panel`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${active}`}
          className="panel sticky top-24 grid h-fit min-h-[36rem] grid-rows-[auto_1fr] overflow-hidden"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={item.slug}
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="grid gap-8 p-8 xl:grid-cols-[1fr_1.05fr] xl:p-10"
            >
              <div className="flex flex-col">
                <p className="eyebrow">{item.category}</p>
                <h3 className="mt-3 font-display text-3xl tracking-tight text-text">{item.title}</h3>
                <p className="mt-4 leading-relaxed text-text-2">{item.summary}</p>
                <p className="eyebrow mt-8 mb-3">Typical deliverables</p>
                <ul className="grid gap-2 text-sm text-text-2">
                  {item.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2">
                      <Check aria-hidden className="mt-0.5 size-3.5 shrink-0 text-lavender" />
                      {d}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap items-center gap-4 pt-8">
                  <Link
                    href={`/contact?service=${item.slug}`}
                    className="group inline-flex min-h-11 items-center gap-1.5 rounded-full bg-text px-5 text-sm font-medium text-black hover:bg-white"
                  >
                    Discuss {item.name}
                    <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                  <Link href={`/services/${item.slug}`} className="inline-flex min-h-11 items-center gap-1 text-sm text-text-2 hover:text-text">
                    Full service page <ArrowRight aria-hidden className="size-3.5" />
                  </Link>
                </div>
              </div>
              <div aria-hidden className="flex items-center justify-center rounded-2xl bg-[radial-gradient(80%_60%_at_50%_40%,rgba(139,92,246,0.12),transparent)] p-4">
                {item.preview}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Mobile & tablet: accordion with inline previews */}
      <div className="flex flex-col lg:hidden">
        {groups.map((g) => (
          <div key={g.id} className="mb-6">
            <p className="eyebrow mb-2">
              <span className="text-lavender/70">{g.number}</span> {g.name}
            </p>
            <ul className="border-t border-line">
              {items.map((it, i) => {
                if (it.categoryId !== g.id) return null;
                const open = openMobile === i;
                return (
                  <li key={it.slug} className="border-b border-line">
                    <h3>
                      <button
                        type="button"
                        aria-expanded={open}
                        aria-controls={`${baseId}-m-${i}`}
                        onClick={() => setOpenMobile(open ? null : i)}
                        className="flex min-h-14 w-full items-center gap-3 text-left font-display text-lg tracking-tight text-text"
                      >
                        <span className="font-mono text-[11px] text-muted">{it.number}</span>
                        {it.name}
                        <ChevronDown aria-hidden className={cn("ml-auto size-4 text-text-2 transition-transform", open && "rotate-180")} />
                      </button>
                    </h3>
                    <div id={`${baseId}-m-${i}`} hidden={!open} className="pb-6">
                      <p className="text-[0.95rem] leading-relaxed text-text-2">{it.summary}</p>
                      <div aria-hidden className="my-5 flex justify-center overflow-hidden rounded-2xl border border-line bg-bg p-3">
                        {open && it.preview}
                      </div>
                      <div className="flex flex-wrap gap-3">
                        <Link href={`/services/${it.slug}`} className="inline-flex min-h-11 items-center gap-1 rounded-full border border-line px-4 text-sm text-text">
                          Full service page <ArrowRight aria-hidden className="size-3.5" />
                        </Link>
                        <Link
                          href={`/contact?service=${it.slug}`}
                          className="inline-flex min-h-11 items-center gap-1 rounded-full bg-text px-4 text-sm font-medium text-black"
                        >
                          Discuss <ArrowUpRight aria-hidden className="size-3.5" />
                        </Link>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
}
