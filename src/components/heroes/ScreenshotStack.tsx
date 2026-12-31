import Image from "next/image";
import type { Project } from "@/content/types";
import { cn } from "@/lib/utils";

/**
 * Three real project screenshots fanned into a floating stack with perspective,
 * each drifting on its own cycle. Uses only images that exist for the project.
 */
const slots = [
  { cls: "z-30 [--ry:-10deg] [--rz:-3deg] [--x:-14%] [--y:6%]", delay: "0s", w: "w-[68%]" },
  { cls: "z-20 [--ry:-16deg] [--rz:4deg] [--x:18%] [--y:-18%]", delay: "-2.3s", w: "w-[58%]" },
  { cls: "z-10 [--ry:-22deg] [--rz:-7deg] [--x:30%] [--y:28%]", delay: "-4.6s", w: "w-[50%]" },
];

export function ScreenshotStack({ projects, className }: { projects: Project[]; className?: string }) {
  const shots = projects.filter((p) => p.images[0]).slice(0, 3);
  return (
    <div className={cn("relative aspect-[5/4] w-[min(34rem,92vw)] [perspective:1400px]", className)} aria-hidden>
      {shots.map((p, i) => {
        const s = slots[i];
        return (
          <div
            key={p.slug}
            className={cn("absolute left-1/2 top-1/2 [transform-style:preserve-3d]", s.cls, s.w)}
            style={{ transform: "translate(-50%,-50%) translate(var(--x), var(--y)) rotateY(var(--ry)) rotateZ(var(--rz))" }}
          >
            <div className="animate-float" style={{ animationDelay: s.delay, animationDuration: `${8 + i}s` }}>
              <div
                className={cn(
                  "relative aspect-[16/10] overflow-hidden rounded-xl border bg-card shadow-[0_40px_90px_-30px_rgba(0,0,0,0.95)]",
                  i === 0 ? "border-lavender/35 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.95),0_0_50px_-16px_rgba(139,92,246,0.6)]" : "border-white/12",
                )}
              >
                <Image src={p.images[0].src} alt="" fill sizes="(min-width:1024px) 24rem, 60vw" priority={i === 0} className="object-cover object-top" />
                <span className="absolute left-2.5 top-2.5 rounded-full border border-white/15 bg-black/55 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-text backdrop-blur">
                  {p.classification}
                </span>
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-3 pb-2.5 pt-8 font-display text-sm text-white">{p.name}</span>
              </div>
            </div>
          </div>
        );
      })}
      {/* Floor reflection */}
      <div className="absolute inset-x-[10%] bottom-[-6%] h-px bg-gradient-to-r from-transparent via-lavender/50 to-transparent" />
      <div className="absolute inset-x-[20%] bottom-[-6%] h-24 bg-[radial-gradient(50%_100%_at_50%_100%,rgba(139,92,246,0.25),transparent)]" />
    </div>
  );
}
