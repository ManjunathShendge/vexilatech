"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowUpRight, Pause, Play, X } from "lucide-react";
import { cn } from "@/lib/utils";

export type GalleryTile =
  | { kind: "image"; src: string; alt: string; name: string; caption: string; href: string }
  | { kind: "concept"; name: string; caption: string; node: React.ReactNode };

/** Three staggered rows drifting in alternating directions; static swipeable rows on small screens. */
export function GalleryWall({ rows }: { rows: GalleryTile[][] }) {
  const [paused, setPaused] = useState(false);
  const [open, setOpen] = useState<GalleryTile | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  const show = (t: GalleryTile) => {
    setOpen(t);
    dialog.current?.showModal();
  };

  return (
    <div className={cn("relative", paused && "paused")}>
      <div className="flex flex-col gap-4">
        {rows.map((row, r) => (
          <div key={r} className="group/marquee fade-x overflow-x-auto scrollbar-none max-md:snap-x max-md:snap-mandatory md:overflow-hidden">
            <div
              className={cn(
                "flex w-max gap-4 px-4 md:px-0",
                r % 2 ? "md:animate-marquee-rev" : "md:animate-marquee",
                r === 1 && "md:-ml-40",
              )}
              style={{ "--dur": `${90 + r * 15}s` } as React.CSSProperties}
            >
              {[0, 1].map((copy) => (
                <ul key={copy} className={cn("flex gap-4", copy === 1 && "max-md:hidden")} aria-hidden={copy === 1} inert={copy === 1}>
                  {row.map((t, i) => (
                    <li key={i} className="shrink-0 max-md:snap-center">
                      <Tile t={t} onOpen={() => show(t)} />
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="container-x mt-8 flex justify-end">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          className="glass hidden min-h-11 items-center gap-2 rounded-full px-4 text-sm text-text-2 hover:text-text md:inline-flex motion-reduce:hidden"
        >
          {paused ? <Play className="size-3.5" /> : <Pause className="size-3.5" />}
          {paused ? "Play gallery" : "Pause gallery"}
        </button>
      </div>

      <dialog
        ref={dialog}
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        className="m-auto w-[min(64rem,calc(100vw-2rem))] max-h-[calc(100dvh-2rem)] overflow-hidden rounded-3xl border border-line bg-surface p-0 text-text backdrop:bg-black/80 backdrop:backdrop-blur-sm"
        aria-label={open ? `${open.name} preview` : "Preview"}
      >
        {open && (
          <div className="flex flex-col">
            <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-3">
              <div>
                <p className="font-display text-lg tracking-tight">{open.name}</p>
                <p className="text-xs text-muted">{open.caption}</p>
              </div>
              <div className="flex items-center gap-2">
                {open.kind === "image" && (
                  <Link href={open.href} className="inline-flex min-h-10 items-center gap-1 rounded-full bg-text px-4 text-sm font-medium text-black">
                    View project <ArrowUpRight className="size-3.5" />
                  </Link>
                )}
                <button type="button" onClick={() => dialog.current?.close()} aria-label="Close preview" className="grid size-10 place-items-center rounded-full border border-line">
                  <X className="size-4" />
                </button>
              </div>
            </div>
            {open.kind === "image" ? (
              <div className="relative aspect-[16/10] w-full">
                <Image src={open.src} alt={open.alt} fill sizes="(min-width: 1024px) 64rem, 100vw" className="object-contain" />
              </div>
            ) : (
              <div className="flex justify-center overflow-auto bg-bg p-6 sm:p-10 [&>*]:origin-top sm:[&>*]:scale-125">{open.node}</div>
            )}
          </div>
        )}
      </dialog>
    </div>
  );
}

function Tile({ t, onOpen }: { t: GalleryTile; onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group relative block h-56 overflow-hidden rounded-2xl border border-line bg-card text-left sm:h-64"
      aria-label={`Open preview: ${t.name}${t.kind === "concept" ? " (concept interface)" : ""}`}
    >
      {t.kind === "image" ? (
        <span className="relative block h-full w-[22rem] sm:w-[26rem]">
          <Image src={t.src} alt="" fill sizes="26rem" className="object-cover object-top transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.04]" />
        </span>
      ) : (
        <span className="pointer-events-none flex h-full items-center justify-center bg-[radial-gradient(80%_80%_at_50%_30%,rgba(139,92,246,0.12),transparent)] px-6 transition-transform duration-700 group-hover:scale-[1.03]">
          {t.node}
        </span>
      )}
      <span className="pointer-events-none absolute inset-x-0 bottom-0 flex translate-y-2 items-end justify-between bg-gradient-to-t from-black/85 to-transparent p-4 pt-12 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
        <span>
          <span className="block font-display text-base text-white">{t.name}</span>
          <span className="block text-xs text-text-2">{t.caption}</span>
        </span>
        <ArrowUpRight className="size-4 text-white" />
      </span>
    </button>
  );
}
