import Image from "next/image";
import type { Project } from "@/content/types";
import { cn } from "@/lib/utils";

/**
 * A project's real screenshot, or — when none exists — a clearly labelled abstract
 * placeholder. We never fabricate a screenshot of a shipped product.
 */
export function ProjectVisual({
  project,
  index = 0,
  sizes,
  priority,
  className,
}: {
  project: Project;
  index?: number;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const img = project.images[index] ?? project.images[0];
  if (img) {
    return (
      <div className={cn("relative overflow-hidden bg-card", className)}>
        <Image src={img.src} alt={img.alt} fill sizes={sizes} priority={priority} className="object-cover object-top" />
      </div>
    );
  }
  return (
    <div
      className={cn(
        "relative flex flex-col justify-between overflow-hidden bg-[radial-gradient(90%_70%_at_30%_20%,rgba(139,92,246,0.22),transparent_60%),linear-gradient(160deg,#141420,#0a0a0e)] p-5",
        className,
      )}
      role="img"
      aria-label={`Abstract placeholder for ${project.name}; no screenshot available`}
    >
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(70%_70%_at_50%_40%,#000,transparent)]" />
      <span className="relative self-end rounded-full border border-white/15 bg-black/30 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-text-2">
        No screenshot · abstract visual
      </span>
      <p className="relative font-display text-[clamp(1.5rem,4vw,2.5rem)] leading-none tracking-tight text-white/85">
        {project.name}
        <span className="serif-i mt-2 block text-[0.55em] text-lavender/80">{project.tagline}</span>
      </p>
    </div>
  );
}
