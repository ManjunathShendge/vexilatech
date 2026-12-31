import type { Location } from "@/content/types";
import { cn } from "@/lib/utils";

type Zone = Location["zones"][number];

const mod = (n: number) => ((n % 24) + 24) % 24;
const pct = (h: number) => `${(h / 24) * 100}%`;
const fmt = (h: number) => {
  const m = mod(h);
  return `${String(Math.floor(m)).padStart(2, "0")}:${m % 1 ? "30" : "00"}`;
};

/** A zone's working day as UTC segments on a 0–24 axis, split where it wraps past midnight. */
function segments(z: Zone): [number, number][] {
  const s = mod(z.start - z.utcOffset);
  const e = s + (z.end - z.start);
  return e <= 24 ? [[s, e]] : [[s, 24], [0, e - 24]];
}

function intersect(a: [number, number][], b: [number, number][]) {
  const out: [number, number][] = [];
  for (const [as, ae] of a) for (const [bs, be] of b) {
    const s = Math.max(as, bs);
    const e = Math.min(ae, be);
    if (e > s) out.push([s, e]);
  }
  return out;
}

/** Working days of Vexila and the client's cities on a shared 24-hour timeline, with the live overlap lit up. */
export function TimeOverlap({ zones }: { zones: Location["zones"] }) {
  const self = zones.find((z) => z.self) ?? zones[0];
  const others = zones.filter((z) => z !== self);
  const overlap = intersect(segments(self), segments(others[0]));

  return (
    <div className="relative w-[min(34rem,92vw)]" aria-hidden>
      <div className="panel relative overflow-hidden p-5 sm:p-7">
        <div className="mb-5 flex items-center justify-between">
          <p className="eyebrow">Working hours · 24h</p>
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-lavender">
            <span className="size-1.5 rounded-full bg-lavender [animation:pulse-dot_2s_ease-in-out_infinite]" />
            Live overlap
          </span>
        </div>

        <div className="relative">
          {/* Overlap band across all tracks */}
          {overlap.map(([s, e]) => (
            <div
              key={s}
              className="absolute inset-y-0 rounded-lg border border-lavender/40 bg-lavender/[0.12] shadow-[0_0_40px_-6px_rgba(139,92,246,0.7)] [animation:pulse-dot_4s_ease-in-out_infinite]"
              style={{ left: pct(s), width: pct(e - s) }}
            />
          ))}
          {/* Sweeping time cursor */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-white/60 to-transparent [animation:tz-cursor_14s_linear_infinite]" />

          <ul className="relative flex flex-col gap-4">
            {[self, ...others].map((z, zi) => (
              <li key={z.city} className="intro-rise" style={{ "--d": `${200 + zi * 140}ms` } as React.CSSProperties}>
                <div className="mb-1.5 flex items-baseline justify-between gap-3">
                  <span className={cn("text-sm", z.self ? "text-text" : "text-text-2")}>{z.label}</span>
                  <span className="font-mono text-[10px] text-muted">
                    {z.city} · {fmt(z.start)}–{fmt(z.end)}
                  </span>
                </div>
                <div className="relative h-7 rounded-md bg-white/[0.03] ring-1 ring-inset ring-white/[0.06]">
                  {segments(z).map(([s, e]) => (
                    <div
                      key={s}
                      className={cn(
                        "absolute inset-y-1 origin-left rounded [animation:tz-grow_900ms_cubic-bezier(.2,.7,.2,1)_both]",
                        z.self ? "bg-gradient-to-r from-accent to-lavender" : "bg-white/20",
                      )}
                      style={{ left: pct(s), width: pct(e - s), animationDelay: `${300 + zi * 140}ms` }}
                    />
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-3 flex justify-between font-mono text-[9px] text-muted">
          {[0, 6, 12, 18, 24].map((h) => (
            <span key={h}>{String(h).padStart(2, "0")}:00 UTC</span>
          ))}
        </div>
      </div>
    </div>
  );
}
