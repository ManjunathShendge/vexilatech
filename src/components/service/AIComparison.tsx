import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";

type Item = { name: string; slug: string; oneLiner: string; example: string; autonomy: 1 | 2 | 3 | 4 };

/** Chatbots → AI bots → AI agents → agentic platforms, ordered by how much the system does on its own. */
export function AIComparison({ items, current }: { items: Item[]; current?: string }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {items.map((it, i) => (
        <Reveal key={it.slug} delay={i * 70}>
          <Link
            href={`/services/${it.slug}`}
            aria-current={current === it.slug ? "page" : undefined}
            className={cn(
              "panel group flex h-full flex-col p-6 transition-colors hover:border-line-strong",
              current === it.slug && "border-lavender/40 shadow-[0_0_50px_-20px_rgba(139,92,246,0.6)]",
            )}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] text-muted">Autonomy</span>
              <span className="flex gap-1" aria-label={`Autonomy level ${it.autonomy} of 4`}>
                {[1, 2, 3, 4].map((l) => (
                  <span key={l} className={cn("h-1.5 w-5 rounded-full", l <= it.autonomy ? "bg-lavender" : "bg-white/10")} />
                ))}
              </span>
            </div>
            <h3 className="mt-6 flex items-center justify-between font-display text-2xl tracking-tight text-text">
              {it.name}
              <ArrowUpRight aria-hidden className="size-4 text-text-2 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-text">{it.oneLiner}</p>
            <p className="mt-auto border-t border-line pt-4 text-sm leading-relaxed text-text-2">
              <span className="eyebrow mb-2 block">Example</span>
              {it.example}
            </p>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}
