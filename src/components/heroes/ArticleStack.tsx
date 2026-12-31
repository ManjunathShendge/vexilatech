import type { Post } from "@/content/types";
import { cn, formatDate } from "@/lib/utils";
import { PostThumb } from "@/components/blog/PostThumb";

const slots = [
  { cls: "z-30 [--ry:-8deg] [--rz:-2deg] [--x:-12%] [--y:8%]", w: "w-[66%]", delay: "0s" },
  { cls: "z-20 [--ry:-14deg] [--rz:5deg] [--x:20%] [--y:-16%]", w: "w-[56%]", delay: "-2.5s" },
  { cls: "z-10 [--ry:-20deg] [--rz:-6deg] [--x:30%] [--y:30%]", w: "w-[48%]", delay: "-5s" },
];

/** The latest articles as floating editorial cards with their generated thumbnails. */
export function ArticleStack({ posts, className }: { posts: Post[]; className?: string }) {
  return (
    <div className={cn("relative aspect-[5/4] w-[min(34rem,92vw)] [perspective:1400px]", className)} aria-hidden>
      {posts.slice(0, 3).map((p, i) => {
        const s = slots[i];
        return (
          <div
            key={p.slug}
            className={cn("absolute left-1/2 top-1/2 [transform-style:preserve-3d]", s.cls, s.w)}
            style={{ transform: "translate(-50%,-50%) translate(var(--x), var(--y)) rotateY(var(--ry)) rotateZ(var(--rz))" }}
          >
            <div className="animate-float" style={{ animationDelay: s.delay, animationDuration: `${8 + i}s` }}>
              <div className={cn("overflow-hidden rounded-xl border bg-card shadow-[0_40px_90px_-30px_rgba(0,0,0,0.95)]", i === 0 ? "border-lavender/35" : "border-white/12")}>
                <div className="relative aspect-[16/9]">
                  <PostThumb motif={p.motif} />
                </div>
                <div className="p-3">
                  <p className="font-mono text-[9px] text-lavender/90">
                    {p.category} · {p.readingMinutes} min
                  </p>
                  <p className="mt-1 line-clamp-2 font-display text-[13px] leading-snug tracking-tight text-text">{p.title}</p>
                  <p className="mt-1.5 font-mono text-[9px] text-muted">{formatDate(p.date)}</p>
                </div>
              </div>
            </div>
          </div>
        );
      })}
      <div className="absolute inset-x-[20%] bottom-[-4%] h-24 bg-[radial-gradient(50%_100%_at_50%_100%,rgba(139,92,246,0.25),transparent)]" />
    </div>
  );
}
