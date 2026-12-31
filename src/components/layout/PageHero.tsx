import { cn } from "@/lib/utils";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Italicise } from "@/components/ui/Heading";
import { Particles } from "@/components/home/Particles";

/**
 * Shared inner-page hero: breadcrumb, eyebrow, display heading and lede on the left,
 * a page-specific animated illustration on the right, over a beam + faint grid.
 *
 * The gradient is applied to the animated inner span, not the <h1>: Chrome paints
 * `background-clip: text` invisible when a transformed child sits inside it.
 */
export function PageHero({
  crumbs,
  eyebrow,
  title,
  italic,
  lede,
  children,
  aside,
  asideClassName,
  className,
}: {
  crumbs: { name: string; href: string }[];
  eyebrow?: string;
  title: string;
  italic?: string;
  lede?: React.ReactNode;
  children?: React.ReactNode;
  aside?: React.ReactNode;
  asideClassName?: string;
  className?: string;
}) {
  return (
    <section className={cn("relative isolate overflow-hidden pb-16 pt-28 sm:pb-24 sm:pt-36", className)}>
      <div aria-hidden className="intro-fade pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(70%_60%_at_30%_20%,#000,transparent)]" />
        <div className="absolute left-[18%] top-0 h-[40rem] w-[46rem] -translate-x-1/2 animate-beam bg-[radial-gradient(50%_100%_at_50%_0%,rgba(196,181,253,0.2),rgba(139,92,246,0.06)_45%,transparent_72%)]" />
        <div className="absolute left-[18%] top-0 h-96 w-px bg-gradient-to-b from-white/50 via-lavender/30 to-transparent" />
        <div className="absolute right-[-10%] top-[10%] h-[30rem] w-[30rem] rounded-full bg-accent-2/10 blur-[120px]" />
        <Particles />
        <div className="noise absolute inset-0" />
      </div>

      <div className="container-x">
        <Breadcrumbs items={crumbs} />
        <div className={cn("grid gap-12 lg:gap-16", !!aside && "lg:grid-cols-[1.1fr_1fr] lg:items-center")}>
          <div>
            {eyebrow && (
              <p className="eyebrow intro-rise mb-5 flex items-center gap-2.5">
                <span aria-hidden className="h-px w-6 bg-gradient-to-r from-transparent to-lavender/70" />
                {eyebrow}
              </p>
            )}
            <h1 className={cn(aside ? "display-hero max-w-[20ch]" : "display-xl max-w-[17ch]")}>
              <span className="intro-line">
                <span className="text-gradient" style={{ "--d": "80ms" } as React.CSSProperties}>
                  <Italicise text={title} italic={italic} />
                </span>
              </span>
            </h1>
            {lede && (
              <p className="intro-rise mt-7 max-w-xl text-lg leading-relaxed text-text-2" style={{ "--d": "220ms" } as React.CSSProperties}>
                {lede}
              </p>
            )}
            {children && (
              <div className="intro-rise mt-9" style={{ "--d": "320ms" } as React.CSSProperties}>
                {children}
              </div>
            )}
          </div>
          {aside && (
            <div className={cn("intro-rise relative flex justify-center lg:justify-end", asideClassName)} style={{ "--d": "260ms" } as React.CSSProperties}>
              <div aria-hidden className="absolute left-1/2 top-1/2 -z-10 size-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/15 blur-3xl" />
              {aside}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
