import Link from "next/link";
import { site } from "@/config/site";
import { cn } from "@/lib/utils";

/** The Vexila mark: two slanted beams forming a V. Square viewBox so it sizes like an icon. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="-20 -92 484 484" aria-hidden className={cn("size-7", className)}>
      <g fill="#8D6EFB">
        <polygon points="0,60 108,265 171,146 123,60" />
        <polygon points="444,0 268,0 116,282 125,300 215,300 348,55 416,55" />
      </g>
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("group inline-flex min-h-11 items-center gap-2", className)} aria-label={`${site.name} home`}>
      <LogoMark className="size-8 transition-transform duration-300 group-hover:-translate-y-0.5" />
      <span className="font-display text-[1.1rem] font-semibold tracking-[-0.03em] text-text">{site.name}</span>
    </Link>
  );
}
