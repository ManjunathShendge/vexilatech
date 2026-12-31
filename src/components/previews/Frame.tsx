import { cn } from "@/lib/utils";

/** Window chrome for concept interfaces. Sample data only — always labelled as a concept. */
export function Frame({
  title,
  children,
  className,
  bodyClassName,
  label = true,
}: {
  title?: string;
  children: React.ReactNode;
  className?: string;
  bodyClassName?: string;
  label?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-white/10 bg-[#0c0c10] text-[10px] text-text-2 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.06)]",
        className,
      )}
    >
      <div className="flex h-7 items-center gap-1.5 border-b border-white/[0.06] bg-white/[0.02] px-3">
        <span className="size-2 rounded-full bg-white/15" />
        <span className="size-2 rounded-full bg-white/10" />
        <span className="size-2 rounded-full bg-white/10" />
        {title && <span className="ml-2 truncate font-mono text-[9px] text-muted">{title}</span>}
        {label && (
          <span className="ml-auto rounded-full border border-white/10 px-1.5 py-px font-mono text-[8px] uppercase tracking-wider text-muted">
            Concept
          </span>
        )}
      </div>
      <div className={cn("p-3", bodyClassName)}>{children}</div>
    </div>
  );
}

export function Dot({ tone = "lavender", pulse }: { tone?: "lavender" | "green" | "blue" | "amber" | "muted"; pulse?: boolean }) {
  const c = {
    lavender: "bg-lavender",
    green: "bg-emerald-400",
    blue: "bg-blue",
    amber: "bg-amber-300",
    muted: "bg-white/25",
  }[tone];
  return <span className={cn("inline-block size-1.5 shrink-0 rounded-full", c, pulse && "animate-pulse-dot")} />;
}

export function Pill({ children, tone = "muted" }: { children: React.ReactNode; tone?: "muted" | "accent" | "green" | "amber" }) {
  const c = {
    muted: "border-white/10 text-text-2",
    accent: "border-lavender/30 bg-lavender/10 text-lavender",
    green: "border-emerald-400/25 bg-emerald-400/10 text-emerald-300",
    amber: "border-amber-300/25 bg-amber-300/10 text-amber-200",
  }[tone];
  return <span className={cn("inline-flex items-center rounded-full border px-1.5 py-px text-[8.5px] leading-tight", c)}>{children}</span>;
}

export function Bar({ w, className }: { w: string; className?: string }) {
  return <span className={cn("block h-1.5 rounded-full bg-white/10", className)} style={{ width: w }} />;
}

/** Smooth area chart from a list of values (0–100). */
export function AreaChart({ values, className, id }: { values: number[]; className?: string; id: string }) {
  const w = 300;
  const h = 90;
  const step = w / (values.length - 1);
  const pts = values.map((v, i) => [i * step, h - (v / 100) * h] as const);
  const d = pts.reduce((acc, [x, y], i) => {
    if (i === 0) return `M${x},${y}`;
    const [px, py] = pts[i - 1];
    const cx = (px + x) / 2;
    return `${acc} C${cx},${py} ${cx},${y} ${x},${y}`;
  }, "");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className={cn("w-full overflow-visible", className)} preserveAspectRatio="none" aria-hidden>
      <defs>
        <linearGradient id={`ac-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8b5cf6" stopOpacity="0.35" />
          <stop offset="1" stopColor="#8b5cf6" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0.25, 0.5, 0.75].map((f) => (
        <line key={f} x1="0" x2={w} y1={h * f} y2={h * f} stroke="rgba(255,255,255,0.05)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      ))}
      <path d={`${d} L${w},${h} L0,${h} Z`} fill={`url(#ac-${id})`} />
      <path d={d} fill="none" stroke="#c4b5fd" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      <circle cx={pts[pts.length - 1][0]} cy={pts[pts.length - 1][1]} r="3" fill="#c4b5fd" />
    </svg>
  );
}

export function Bars({ values, className, animate }: { values: number[]; className?: string; animate?: boolean }) {
  return (
    <div className={cn("flex h-full items-end gap-[3px]", className)} aria-hidden>
      {values.map((v, i) => (
        <span
          key={i}
          className={cn(
            "flex-1 origin-bottom rounded-t-[2px]",
            i === values.length - 2 ? "bg-lavender/80" : "bg-white/12",
            animate && "[animation:bar-grow_1.2s_var(--ease-out)_both]",
          )}
          style={{ height: `${v}%`, animationDelay: animate ? `${i * 60}ms` : undefined }}
        />
      ))}
    </div>
  );
}
