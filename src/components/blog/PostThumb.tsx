import type { Post } from "@/content/types";
import { cn } from "@/lib/utils";

/** Custom SVG thumbnails per article motif — no stock imagery. */
export function PostThumb({ motif, className }: { motif: Post["motif"]; className?: string }) {
  return (
    <div className={cn("absolute inset-0 bg-[#0b0b10]", className)} aria-hidden>
      <div className="absolute inset-0 bg-[radial-gradient(70%_80%_at_50%_0%,rgba(139,92,246,0.25),transparent_60%)]" />
      <svg viewBox="0 0 400 300" className="absolute inset-0 size-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={`pt-${motif}`} x1="0" x2="1">
            <stop offset="0" stopColor="#c4b5fd" stopOpacity="0" />
            <stop offset="0.5" stopColor="#c4b5fd" />
            <stop offset="1" stopColor="#c4b5fd" stopOpacity="0" />
          </linearGradient>
        </defs>
        {motif === "migration" && (
          <g fill="none" stroke="rgba(255,255,255,0.18)">
            {Array.from({ length: 6 }).map((_, i) => (
              <rect key={i} x={40} y={60 + i * 30} width={90} height={18} rx={4} />
            ))}
            {Array.from({ length: 6 }).map((_, i) => (
              <path key={`p${i}`} d={`M130 ${69 + i * 30} C 200 ${69 + i * 30}, 200 150, 270 150`} stroke={i === 2 ? `url(#pt-${motif})` : "rgba(255,255,255,0.1)"} />
            ))}
            <rect x={270} y={100} width={90} height={100} rx={12} stroke="#c4b5fd" strokeOpacity="0.7" />
            <path d="M285 125h60M285 145h60M285 165h40" stroke="rgba(255,255,255,0.25)" />
          </g>
        )}
        {motif === "agents" && (
          <g fill="none">
            {[
              [200, 150, 26],
              [100, 80, 14],
              [310, 90, 14],
              [90, 220, 14],
              [300, 220, 14],
            ].map(([x, y, r], i) => (
              <g key={i}>
                {i > 0 && <path d={`M200 150 L${x} ${y}`} stroke={i === 2 ? `url(#pt-${motif})` : "rgba(255,255,255,0.14)"} />}
                <circle cx={x} cy={y} r={r} fill="#121218" stroke={i === 0 ? "#c4b5fd" : "rgba(255,255,255,0.2)"} />
              </g>
            ))}
            <circle cx={200} cy={150} r={46} stroke="rgba(196,181,253,0.2)" strokeDasharray="3 6" />
          </g>
        )}
        {motif === "geo" && (
          <g fill="none">
            <rect x={70} y={70} width={260} height={46} rx={23} stroke="rgba(255,255,255,0.2)" />
            <circle cx={98} cy={93} r={8} stroke="rgba(255,255,255,0.35)" />
            <path d="M120 93h120" stroke="rgba(255,255,255,0.18)" />
            <rect x={70} y={140} width={260} height={100} rx={16} stroke="#c4b5fd" strokeOpacity="0.55" />
            <path d="M92 168h200M92 188h170M92 208h120" stroke="rgba(255,255,255,0.16)" />
            <rect x={224} y={200} width={28} height={16} rx={4} fill="rgba(196,181,253,0.25)" />
            <rect x={258} y={200} width={28} height={16} rx={4} fill="rgba(255,255,255,0.08)" />
          </g>
        )}
      </svg>
      <div className="noise absolute inset-0" />
    </div>
  );
}
