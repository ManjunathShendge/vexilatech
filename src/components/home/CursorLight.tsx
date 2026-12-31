"use client";

import { useEffect, useRef } from "react";

/** A soft light that trails the cursor within its section (desktop fine pointers only). */
export function CursorLight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const section = el?.parentElement;
    if (!el || !section) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let x = 0.5,
      y = 0.6,
      cx = 0.5,
      cy = 0.6;
    const tick = () => {
      cx += (x - cx) * 0.07;
      cy += (y - cy) * 0.07;
      el.style.background = `radial-gradient(520px circle at ${(cx * 100).toFixed(2)}% ${(cy * 100).toFixed(2)}%, rgba(196,181,253,0.13), transparent 60%)`;
      raf = Math.abs(x - cx) + Math.abs(y - cy) > 0.001 ? requestAnimationFrame(tick) : 0;
    };
    const onMove = (e: PointerEvent) => {
      const r = section.getBoundingClientRect();
      x = (e.clientX - r.left) / r.width;
      y = (e.clientY - r.top) / r.height;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    section.addEventListener("pointermove", onMove);
    return () => {
      section.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return <div ref={ref} aria-hidden className="pointer-events-none absolute inset-0 -z-10" />;
}
