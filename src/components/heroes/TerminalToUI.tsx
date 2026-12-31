import { Check, Database, Lock, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * A terminal "builds" a product: commands type in on the left while the
 * interface assembles on the right. Everything is CSS keyframes on a 12s loop.
 */
const lines: { text: string; tone?: "cmd" | "ok" | "dim"; d: number }[] = [
  { text: "$ vexila new client-portal --stack next,supabase", tone: "cmd", d: 0 },
  { text: "✓ typed schema: users, listings, enquiries", tone: "ok", d: 0.9 },
  { text: "✓ row-level security policies applied", tone: "ok", d: 1.7 },
  { text: "✓ auth: email, magic link, roles", tone: "ok", d: 2.5 },
  { text: "✓ staging deployed → preview.vexila.dev", tone: "ok", d: 3.4 },
  { text: "running 42 checks · a11y · perf · types", tone: "dim", d: 4.3 },
  { text: "✓ all green — ready for review", tone: "ok", d: 5.4 },
];

const blocks = [
  { d: 1.0, cls: "col-span-3 h-7", inner: <span className="flex h-full items-center gap-2 px-2"><span className="size-3 rounded bg-lavender/60" /><span className="h-1.5 w-16 rounded-full bg-white/20" /><span className="ml-auto h-1.5 w-8 rounded-full bg-white/10" /></span> },
  { d: 1.8, cls: "col-span-1 row-span-2", inner: <span className="flex h-full flex-col gap-1.5 p-2">{[0, 1, 2, 3].map((i) => <span key={i} className={cn("h-1.5 rounded-full", i === 0 ? "bg-lavender/60" : "bg-white/10")} style={{ width: `${80 - i * 12}%` }} />)}</span> },
  { d: 2.6, cls: "col-span-2 h-16", inner: <span className="flex h-full items-end gap-1 p-2">{[30, 55, 45, 70, 60, 90, 75].map((h, i) => <span key={i} className={cn("flex-1 rounded-t-sm", i === 5 ? "bg-lavender/70" : "bg-white/12")} style={{ height: `${h}%` }} />)}</span> },
  { d: 3.5, cls: "col-span-2 h-14", inner: <span className="flex h-full flex-col justify-center gap-1.5 p-2">{[0, 1, 2].map((i) => <span key={i} className="flex items-center gap-2"><span className="size-2.5 rounded-full bg-white/15" /><span className="h-1.5 flex-1 rounded-full bg-white/10" /><span className={cn("h-3 w-8 rounded-full", i === 1 ? "bg-emerald-400/25" : "bg-white/10")} /></span>)}</span> },
  { d: 4.4, cls: "col-span-1 h-14", inner: <span className="flex h-full flex-col items-center justify-center gap-1"><Lock className="size-3.5 text-lavender" /><span className="h-1 w-8 rounded-full bg-white/15" /></span> },
];

export function TerminalToUI({ className }: { className?: string }) {
  return (
    <div className={cn("relative w-[min(34rem,92vw)]", className)} aria-hidden>
      <div className="grid grid-cols-[1.15fr_1fr] gap-3 [perspective:1400px] sm:gap-4">
        {/* Terminal */}
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0a0a0e] shadow-[0_40px_90px_-30px_rgba(0,0,0,0.95)] [transform:rotateY(10deg)]">
          <div className="flex h-7 items-center gap-1.5 border-b border-white/[0.06] bg-white/[0.02] px-3">
            <span className="size-2 rounded-full bg-white/15" />
            <span className="size-2 rounded-full bg-white/10" />
            <span className="size-2 rounded-full bg-white/10" />
            <span className="ml-2 font-mono text-[9px] text-muted">zsh — vexila</span>
          </div>
          <div className="flex min-h-[13rem] flex-col gap-1.5 p-3 font-mono text-[10px] leading-relaxed sm:text-[10.5px]">
            {lines.map((l) => (
              <p
                key={l.text}
                className={cn("term-line", l.tone === "cmd" && "text-text", l.tone === "ok" && "text-emerald-300/90", l.tone === "dim" && "text-muted")}
                style={{ "--d": `${l.d}s` } as React.CSSProperties}
              >
                {l.text}
              </p>
            ))}
            <p className="term-line caret text-text" style={{ "--d": "6.2s" } as React.CSSProperties}>
              $
            </p>
          </div>
        </div>

        {/* Assembling UI */}
        <div className="relative overflow-hidden rounded-2xl border border-lavender/25 bg-[#0e0d14] p-3 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.95),0_0_60px_-20px_rgba(139,92,246,0.5)] [transform:rotateY(-8deg)]">
          <div className="mb-3 flex items-center justify-between">
            <span className="h-2 w-12 rounded-full bg-white/25" />
            <span className="build-block flex items-center gap-1 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-1.5 py-0.5 text-[8px] text-emerald-300" style={{ "--d": "5.6s" } as React.CSSProperties}>
              <Check className="size-2.5" /> Live
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {blocks.map((b, i) => (
              <div key={i} className={cn("build-block rounded-lg border border-white/[0.08] bg-white/[0.03]", b.cls)} style={{ "--d": `${b.d}s` } as React.CSSProperties}>
                {b.inner}
              </div>
            ))}
          </div>
          <div className="build-block mt-3 flex items-center justify-between rounded-lg border border-white/[0.08] px-2 py-1.5 text-[8.5px] text-text-2" style={{ "--d": "4.9s" } as React.CSSProperties}>
            <span className="flex items-center gap-1"><Database className="size-3 text-lavender" /> Postgres · typed</span>
            <span className="flex items-center gap-1"><ShieldCheck className="size-3 text-lavender" /> RLS on</span>
          </div>
        </div>
      </div>

      {/* Floating fact chips */}
      {[
        { t: "Founder-led", cls: "-left-3 -top-5" },
        { t: "Bengaluru → worldwide", cls: "-right-2 -bottom-4" },
        { t: "~350k rows migrated", cls: "left-[22%] -bottom-5" },
      ].map((c, i) => (
        <span
          key={c.t}
          className={cn("glass animate-float absolute rounded-full px-3 py-1.5 font-mono text-[10px] text-text-2", c.cls)}
          style={{ animationDelay: `${i * 1.7}s`, animationDuration: `${7 + i}s` }}
        >
          {c.t}
        </span>
      ))}
    </div>
  );
}
