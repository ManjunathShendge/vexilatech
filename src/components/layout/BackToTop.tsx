"use client";

import { ArrowUp } from "lucide-react";

export function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
        document.getElementById("main")?.focus({ preventScroll: true });
      }}
      className="glass inline-flex min-h-10 items-center gap-1.5 rounded-full px-4 text-text-2 transition-colors hover:text-text"
    >
      Back to top <ArrowUp aria-hidden className="size-3.5" />
    </button>
  );
}
