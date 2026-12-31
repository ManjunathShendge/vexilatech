import Link from "next/link";
import type { Post } from "@/content/types";
import { cn, formatDate } from "@/lib/utils";
import { PostThumb } from "./PostThumb";

export function PostCard({ post, large, headingLevel = "h3" }: { post: Post; large?: boolean; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  return (
    <article className="group relative flex h-full flex-col">
      <div className={cn("relative overflow-hidden rounded-2xl border border-line", large ? "aspect-[16/9]" : "aspect-[4/3]")}>
        <PostThumb motif={post.motif} className="transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.03]" />
      </div>
      <div className="mt-5 flex items-center gap-3 font-mono text-[11px] text-muted">
        <span className="text-lavender/90">{post.category}</span>
        <span aria-hidden>·</span>
        <time dateTime={post.date}>{formatDate(post.date)}</time>
        <span aria-hidden>·</span>
        <span>{post.readingMinutes} min read</span>
      </div>
      <H className={cn("mt-3 font-display tracking-tight text-text", large ? "text-3xl" : "text-xl")}>
        <Link href={`/insights/${post.slug}`} className="after:absolute after:inset-0 group-hover:text-lavender transition-colors">
          {post.title}
        </Link>
      </H>
      <p className="mt-2 line-clamp-3 text-[0.95rem] leading-relaxed text-text-2">{post.excerpt}</p>
    </article>
  );
}
