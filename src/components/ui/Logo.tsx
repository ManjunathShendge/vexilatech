import Link from "next/link";
import { site } from "@/config/site";
import { cn } from "@/lib/utils";

/** The mark: a V formed by two converging beams meeting a horizon line. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden className={cn("size-7", className)} fill="none">
      <defs>
        <linearGradient id="vx-a" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" />
          <stop offset="1" stopColor="#c4b5fd" />
        </linearGradient>
      </defs>
      <rect x="0.5" y="0.5" width="31" height="31" rx="9" fill="#0c0c10" stroke="rgba(255,255,255,0.14)" />
      <path d="M8.5 9 L16 23 L23.5 9" stroke="url(#vx-a)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12.5 9 L16 15.5" stroke="rgba(255,255,255,0.35)" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="16" cy="23" r="1.6" fill="#c4b5fd" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("group inline-flex min-h-11 items-center gap-2.5", className)} aria-label={`${site.name} home`}>
      <LogoMark className="transition-transform duration-300 group-hover:rotate-[-6deg]" />
      <span className="font-display text-[1.05rem] font-medium tracking-[-0.03em] text-text">
        {site.shortName}
        <span className="text-muted"> Tech</span>
      </span>
    </Link>
  );
}
