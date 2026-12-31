import { Building2, Dumbbell, GraduationCap, HeartPulse, Plane, Rocket, ShoppingBag, Store, Truck, Users } from "lucide-react";
import { cn } from "@/lib/utils";

const icons = [Building2, HeartPulse, ShoppingBag, GraduationCap, Plane, Truck, Users, Dumbbell, Store, Rocket];

/**
 * Industry names stream across three tilted conveyor rows in alternating directions,
 * with a central "shared problems" card they appear to flow through.
 */
export function IndustryCloud({ names, className }: { names: string[]; className?: string }) {
  const rows = [
    { items: names.slice(0, 5), rev: false, dur: 38 },
    { items: names.slice(5), rev: true, dur: 46 },
    { items: [...names.slice(3, 8)], rev: false, dur: 54 },
    { items: [names[8], names[0], names[9], names[2], names[6]], rev: true, dur: 62 },
  ];
  return (
    <div
      className={cn(
        "relative w-[min(36rem,94vw)] overflow-hidden py-12 [perspective:1200px] [mask-image:radial-gradient(75%_70%_at_50%_50%,#000_55%,transparent_100%)]",
        className,
      )}
      aria-hidden
    >
      <div className="flex flex-col gap-3 [transform:rotateX(22deg)_rotateZ(-6deg)_scale(1.1)] [transform-style:preserve-3d]">
        {rows.map((row, r) => (
          <div key={r} className="fade-x overflow-hidden">
            <div className={cn("flex w-max gap-3", row.rev ? "animate-marquee-rev" : "animate-marquee")} style={{ "--dur": `${row.dur}s` } as React.CSSProperties}>
              {[0, 1].map((copy) => (
                <div key={copy} className="flex gap-3 pr-3">
                  {row.items.map((n) => {
                    const Icon = icons[names.indexOf(n)] ?? Users;
                    const hot = r === 1 && n === names[7];
                    return (
                      <span
                        key={n + copy}
                        className={cn(
                          "flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-2 text-sm whitespace-nowrap",
                          hot ? "border-lavender/50 bg-lavender/10 text-text shadow-[0_0_30px_-8px_rgba(139,92,246,0.9)]" : "border-white/10 bg-[#0f0f14]/90 text-text-2",
                        )}
                      >
                        <Icon className={cn("size-4", hot ? "text-lavender" : "text-muted")} /> {n}
                      </span>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Centre card: what every industry has in common */}
      <div className="glass animate-float absolute right-[6%] top-1/2 w-[13.5rem] -translate-y-1/2 rounded-2xl bg-[#0b0b10]/90 p-4 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] max-sm:right-[4%]">
        <p className="eyebrow mb-3">Shared problems</p>
        <ul className="flex flex-col gap-2 text-xs text-text-2">
          {["Leads scattered across tools", "Manual follow-ups", "Reports built by hand", "Slow, dated websites"].map((t, i) => (
            <li key={t} className="flex items-center gap-2">
              <span className={cn("size-1.5 rounded-full", i === 1 ? "bg-lavender animate-pulse-dot" : "bg-white/25")} /> {t}
            </li>
          ))}
        </ul>
        <p className="mt-3 border-t border-line pt-2.5 text-[11px] text-text">
          Same engineering, <span className="serif-i text-lavender">different rules.</span>
        </p>
      </div>
    </div>
  );
}
