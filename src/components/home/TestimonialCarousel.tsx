"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

type Item = { name: string; company: string; role: string; quote: string; projectName?: string; avatar: React.ReactNode };

export function TestimonialCarousel({ items }: { items: Item[] }) {
  const [i, setI] = useState(0);
  const t = items[i];
  const go = (d: number) => setI((x) => (x + d + items.length) % items.length);
  return (
    <figure className="mx-auto max-w-4xl text-center" aria-roledescription="carousel" aria-label="Client testimonials">
      <blockquote className="font-display text-[clamp(1.6rem,3.4vw,2.75rem)] leading-tight tracking-[-0.03em] text-text" aria-live="polite">
        <span className="serif-i text-lavender">&ldquo;</span>
        {t.quote}
        <span className="serif-i text-lavender">&rdquo;</span>
      </blockquote>
      <figcaption className="mt-10 flex flex-col items-center gap-3">
        {t.avatar}
        <span className="text-text">{t.name}</span>
        <span className="text-sm text-muted">
          {t.role}, {t.company}
          {t.projectName && ` · ${t.projectName}`}
        </span>
      </figcaption>
      {items.length > 1 && (
        <div className="mt-8 flex justify-center gap-2">
          <button type="button" onClick={() => go(-1)} aria-label="Previous testimonial" className="glass grid size-11 place-items-center rounded-full">
            <ArrowLeft className="size-4" />
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Next testimonial" className="glass grid size-11 place-items-center rounded-full">
            <ArrowRight className="size-4" />
          </button>
        </div>
      )}
    </figure>
  );
}
