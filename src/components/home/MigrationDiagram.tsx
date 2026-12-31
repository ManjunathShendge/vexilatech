import { ArrowRight, Code2, Database, FileCode2, Layers, Server } from "lucide-react";
import { cn } from "@/lib/utils";

const stages = [
  { icon: Server, label: "Legacy WordPress", sub: "WPL meta tables" },
  { icon: FileCode2, label: "Python pipeline", sub: "Batched, re-runnable" },
  { icon: Layers, label: "Transformation", sub: "Listings, users, relations" },
  { icon: Database, label: "Supabase Postgres", sub: "Typed tables · RLS" },
  { icon: Code2, label: "Next.js app", sub: "Portal + agent dashboard" },
];

/** The verified Orelp migration path (~350,000 rows), drawn as a pipeline. */
export function MigrationDiagram({ className }: { className?: string }) {
  return (
    <figure className={cn("relative", className)}>
      <ol className="grid gap-2 sm:grid-cols-5 sm:gap-0">
        {stages.map((s, i) => (
          <li key={s.label} className="relative flex items-center gap-3 sm:flex-col sm:gap-3 sm:text-center">
            <span
              className={cn(
                "relative z-10 grid size-12 shrink-0 place-items-center rounded-2xl border bg-card",
                i === 3 ? "border-lavender/50 text-lavender shadow-[0_0_30px_-6px_rgba(139,92,246,0.7)]" : "border-line-strong text-text-2",
              )}
            >
              <s.icon aria-hidden className="size-5" />
            </span>
            <span>
              <span className="block text-sm text-text">{s.label}</span>
              <span className="block font-mono text-[10px] text-muted">{s.sub}</span>
            </span>
            {i < stages.length - 1 && (
              <ArrowRight aria-hidden className="absolute right-[-0.5rem] top-[1.1rem] hidden size-4 text-lavender/60 sm:block" />
            )}
          </li>
        ))}
      </ol>
      <div aria-hidden className="pointer-events-none absolute left-[10%] right-[10%] top-6 hidden h-px overflow-hidden bg-line sm:block">
        <span className="absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-lavender to-transparent [animation:sweep_3.2s_var(--ease-in-out)_infinite]" />
      </div>
      <figcaption className="sr-only">
        Migration path: legacy WordPress database, through a Python migration pipeline and data transformation, into Supabase PostgreSQL, serving a
        modern Next.js application.
      </figcaption>
    </figure>
  );
}
