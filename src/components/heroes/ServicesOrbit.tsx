import { Bot, Globe, LayoutDashboard, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";

/**
 * The 14 services orbiting the four practices. Each ring spins at its own speed;
 * satellites counter-spin so their labels stay upright.
 */
const rings = [
  {
    size: "38%",
    t: "70s",
    reverse: false,
    items: [
      { label: "Web", icon: Globe, node: true },
      { label: "Software", icon: LayoutDashboard, node: true },
      { label: "AI", icon: Bot, node: true },
      { label: "Growth", icon: TrendingUp, node: true },
    ],
  },
  {
    size: "64%",
    t: "110s",
    reverse: true,
    items: ["Websites", "Web Apps", "Landing Pages", "CRM", "ERP", "Internal Tools", "SaaS"].map((label) => ({ label })),
  },
  {
    size: "90%",
    t: "150s",
    reverse: false,
    items: ["Agentic Platforms", "AI Bots", "Chatbots", "AI Agents", "SEO", "GEO", "Social Media"].map((label) => ({ label })),
  },
];

export function ServicesOrbit({ className }: { className?: string }) {
  return (
    <div className={cn("relative aspect-square w-[min(30rem,92vw)] max-sm:text-[0.85em]", className)} aria-hidden>
      {/* Centre */}
      <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
        <div className="absolute inset-0 -m-6 rounded-full bg-lavender/20 blur-2xl [animation:orbit-glow_5s_ease-in-out_infinite]" />
        <Image src="/brand/mark-3d.png" alt="" width={640} height={424} sizes="96px" priority className="relative h-auto w-24 max-sm:w-16 drop-shadow-[0_0_24px_rgba(139,92,246,0.55)]" />
      </div>

      {rings.map((ring, ri) => (
        <div
          key={ri}
          className={cn("absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border", ri === 0 ? "border-lavender/25" : "border-white/[0.09]")}
          style={{ width: ring.size, height: ring.size }}
        >
          <div className={cn("absolute inset-0", ring.reverse ? "spin-rev" : "spin")} style={{ "--t": ring.t } as React.CSSProperties}>
            {/* Comet highlight travelling with the ring */}
            <span className="absolute left-1/2 top-0 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lavender shadow-[0_0_12px_3px_rgba(196,181,253,0.7)]" />
            {ring.items.map((it, i) => {
              const angle = (360 / ring.items.length) * i + ri * 17;
              const Icon = "icon" in it ? it.icon : null;
              return (
                <div key={it.label} className="absolute inset-0" style={{ transform: `rotate(${angle}deg)` }}>
                  <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2" style={{ transform: `translate(-50%,-50%) rotate(${-angle}deg)` }}>
                    <div className={cn(ring.reverse ? "spin" : "spin-rev")} style={{ "--t": ring.t } as React.CSSProperties}>
                      {Icon ? (
                        <span className="flex items-center gap-1.5 rounded-full border border-lavender/40 bg-[#17122a] px-2.5 py-1.5 text-[11px] font-medium max-sm:px-2 max-sm:py-1 max-sm:text-[10px] text-text shadow-[0_0_24px_-6px_rgba(139,92,246,0.9)]">
                          <Icon className="size-3.5 text-lavender" /> {it.label}
                        </span>
                      ) : (
                        <span className="whitespace-nowrap rounded-full border border-white/10 bg-[#0e0e12]/90 px-2 py-1 font-mono text-[9.5px] text-text-2 backdrop-blur max-sm:px-1.5 max-sm:text-[8px]">
                          {it.label}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
