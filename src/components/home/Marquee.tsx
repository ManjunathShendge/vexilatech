"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";

/** Infinite horizontal marquee with faded edges, hover pause and an explicit pause control. */
export function Marquee({
  children,
  label,
  duration = 55,
  reverse = false,
  controls = true,
  className,
}: {
  children: React.ReactNode;
  label: string;
  duration?: number;
  reverse?: boolean;
  controls?: boolean;
  className?: string;
}) {
  const [paused, setPaused] = useState(false);
  return (
    <div className={cn("group/marquee relative", paused && "paused", className)}>
      <div className="fade-x overflow-hidden">
        <div
          className={cn("flex w-max motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center", reverse ? "animate-marquee-rev" : "animate-marquee")}
          style={{ "--dur": `${duration}s` } as React.CSSProperties}
        >
          <ul className="flex shrink-0 items-center motion-reduce:flex-wrap motion-reduce:justify-center" aria-label={label}>
            {children}
          </ul>
          <ul className="flex shrink-0 items-center motion-reduce:hidden" aria-hidden inert>
            {children}
          </ul>
        </div>
      </div>
      {controls && (
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          aria-label={paused ? `Play ${label.toLowerCase()} animation` : `Pause ${label.toLowerCase()} animation`}
          className="glass absolute -bottom-12 right-4 grid size-11 place-items-center rounded-full text-text-2 transition-colors hover:text-text motion-reduce:hidden sm:right-10"
        >
          {paused ? <Play className="size-3.5" /> : <Pause className="size-3.5" />}
        </button>
      )}
    </div>
  );
}
