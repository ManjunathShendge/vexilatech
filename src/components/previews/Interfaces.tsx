import { Bot, Building2, Calendar, Check, Database, MessageCircle, Search, ShoppingBag, User, Users, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import { AreaChart, Bar, Bars, Dot, Frame, Pill } from "./Frame";

/* All figures below are illustrative sample data for concept interfaces. */

export function CrmDashboard({ className }: { className?: string }) {
  const leads = [
    { name: "Aarav Mehta", co: "Northwind Foods", stage: "Proposal", tone: "accent" as const, v: "$4.2k" },
    { name: "Sara Collins", co: "Brightline Dental", stage: "Qualified", tone: "green" as const, v: "$2.8k" },
    { name: "Omar Haddad", co: "Dune Logistics", stage: "New", tone: "muted" as const, v: "$6.1k" },
    { name: "Lena Fischer", co: "Fischer Studio", stage: "Follow-up", tone: "amber" as const, v: "$1.9k" },
  ];
  return (
    <Frame title="app.sample-crm.io / pipeline" className={className} bodyClassName="p-0">
      <div className="grid grid-cols-[2.6rem_1fr]">
        <aside className="flex flex-col items-center gap-2.5 border-r border-white/[0.06] py-3">
          {[Users, Zap, Calendar, Database].map((I, i) => (
            <span key={i} className={cn("grid size-6 place-items-center rounded-md", i === 0 ? "bg-lavender/15 text-lavender" : "text-muted")}>
              <I className="size-3" />
            </span>
          ))}
        </aside>
        <div className="p-3">
          <div className="mb-2.5 flex items-center justify-between">
            <div>
              <p className="text-[11px] font-medium text-text">Sales overview</p>
              <p className="text-[8.5px] text-muted">Last 30 days · sample data</p>
            </div>
            <div className="flex gap-1">
              <Pill>Weekly</Pill>
              <Pill tone="accent">Monthly</Pill>
            </div>
          </div>
          <div className="mb-2.5 grid grid-cols-3 gap-1.5">
            {[
              ["Open leads", "128", "+12"],
              ["Pipeline", "$84.6k", "+8%"],
              ["Win rate", "31%", "+3"],
            ].map(([k, v, d]) => (
              <div key={k} className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2">
                <p className="text-[8px] text-muted">{k}</p>
                <p className="mt-0.5 font-display text-[13px] text-text">{v}</p>
                <p className="text-[8px] text-emerald-300">{d}</p>
              </div>
            ))}
          </div>
          <div className="mb-2.5 rounded-lg border border-white/[0.06] bg-white/[0.015] p-2">
            <AreaChart id="crm" values={[22, 30, 26, 40, 36, 52, 48, 60, 57, 70, 66, 82]} className="h-14" />
          </div>
          <div className="overflow-hidden rounded-lg border border-white/[0.06]">
            {leads.map((l, i) => (
              <div key={l.name} className={cn("grid grid-cols-[1fr_auto_auto] items-center gap-2 px-2 py-1.5", i > 0 && "border-t border-white/[0.05]")}>
                <div className="flex min-w-0 items-center gap-1.5">
                  <span className="grid size-4 shrink-0 place-items-center rounded-full bg-white/10 text-[7px] text-text">{l.name[0]}</span>
                  <div className="min-w-0">
                    <p className="truncate text-[9px] text-text">{l.name}</p>
                    <p className="truncate text-[7.5px] text-muted">{l.co}</p>
                  </div>
                </div>
                <Pill tone={l.tone}>{l.stage}</Pill>
                <span className="font-mono text-[8.5px] text-text-2">{l.v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Frame>
  );
}

export function AgentWorkflow({ className, animate = true }: { className?: string; animate?: boolean }) {
  const nodes = [
    { x: 14, y: 16, icon: MessageCircle, label: "Enquiry", sub: "WhatsApp" },
    { x: 50, y: 16, icon: Bot, label: "AI agent", sub: "Reads KB", accent: true },
    { x: 86, y: 16, icon: Database, label: "CRM", sub: "Create lead" },
    { x: 32, y: 72, icon: Calendar, label: "Calendar", sub: "Check slots" },
    { x: 68, y: 72, icon: User, label: "Approval", sub: "Sales lead" },
  ];
  const edges = [
    "M14,16 L50,16",
    "M50,16 L86,16",
    "M50,16 C50,44 32,44 32,72",
    "M50,16 C50,44 68,44 68,72",
  ];
  return (
    <Frame title="agents / lead-intake.flow" className={className}>
      <div className="mb-2 flex items-center justify-between">
        <p className="text-[11px] font-medium text-text">Lead intake agent</p>
        <span className="flex items-center gap-1 text-[8.5px] text-emerald-300">
          <Dot tone="green" pulse /> Running
        </span>
      </div>
      <div className="relative aspect-[16/10] rounded-lg border border-white/[0.06] bg-[radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:10px_10px]">
        <svg viewBox="0 0 100 90" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden>
          {edges.map((d, i) => (
            <g key={i}>
              <path d={d} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="0.6" vectorEffect="non-scaling-stroke" />
              {animate && (
                <path d={d} fill="none" stroke="#c4b5fd" strokeWidth="1.2" vectorEffect="non-scaling-stroke" className="animate-dash" />
              )}
            </g>
          ))}
        </svg>
        {nodes.map((n) => (
          <div
            key={n.label}
            className={cn(
              "absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 rounded-lg border px-1.5 py-1",
              n.accent ? "border-lavender/40 bg-[#17122a] shadow-[0_0_24px_-4px_rgba(139,92,246,0.6)]" : "border-white/10 bg-[#121216]",
            )}
            style={{ left: `${n.x}%`, top: `${(n.y / 90) * 100}%` }}
          >
            <n.icon className={cn("size-3", n.accent ? "text-lavender" : "text-text-2")} />
            <div className="leading-tight">
              <p className="text-[8.5px] text-text">{n.label}</p>
              <p className="text-[7px] text-muted">{n.sub}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-2 grid grid-cols-3 gap-1.5">
        {[
          ["Step", "Qualify"],
          ["Confidence", "0.86"],
          ["Human gate", "On"],
        ].map(([k, v]) => (
          <div key={k} className="rounded-md border border-white/[0.06] px-1.5 py-1">
            <p className="text-[7.5px] text-muted">{k}</p>
            <p className="text-[9px] text-text">{v}</p>
          </div>
        ))}
      </div>
    </Frame>
  );
}

export function CommerceApp({ className }: { className?: string }) {
  const items = [
    { n: "Linen shirt", p: "$48", h: "from-[#2a2438] to-[#16131f]" },
    { n: "Canvas tote", p: "$26", h: "from-[#1f2a35] to-[#12161c]" },
    { n: "Desk lamp", p: "$64", h: "from-[#30281f] to-[#17140f]" },
    { n: "Ceramic mug", p: "$18", h: "from-[#202a24] to-[#111513]" },
  ];
  return (
    <Frame title="store.sample.shop / admin" className={className}>
      <div className="mb-2 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <ShoppingBag className="size-3 text-lavender" />
          <p className="text-[11px] font-medium text-text">Storefront</p>
        </div>
        <Pill tone="green">142 orders today</Pill>
      </div>
      <div className="mb-2 flex items-center gap-1.5 rounded-md border border-white/[0.06] px-2 py-1 text-muted">
        <Search className="size-2.5" /> <span className="text-[8.5px]">Search products</span>
      </div>
      <div className="grid grid-cols-2 gap-1.5">
        {items.map((it) => (
          <div key={it.n} className="rounded-lg border border-white/[0.06] p-1.5">
            <div className={cn("mb-1.5 aspect-[4/3] rounded-md bg-gradient-to-br", it.h)} />
            <div className="flex items-center justify-between">
              <p className="text-[8.5px] text-text">{it.n}</p>
              <p className="font-mono text-[8.5px] text-text-2">{it.p}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-2 rounded-lg border border-white/[0.06] p-1.5">
        <div className="mb-1 flex justify-between text-[8px] text-muted">
          <span>Revenue this week</span>
          <span className="text-text">$12,480</span>
        </div>
        <div className="h-8">
          <Bars values={[40, 55, 48, 70, 62, 90, 74]} />
        </div>
      </div>
    </Frame>
  );
}

export function ChatMobile({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[1.6rem] border border-white/12 bg-[#0b0b0f] p-1.5 text-[10px] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)]",
        className,
      )}
    >
      <div className="overflow-hidden rounded-[1.2rem] bg-[#0f0f14]">
        <div className="flex items-center gap-2 border-b border-white/[0.06] px-3 pb-2 pt-3">
          <span className="grid size-6 place-items-center rounded-full bg-lavender/15">
            <Bot className="size-3 text-lavender" />
          </span>
          <div className="leading-tight">
            <p className="text-[10px] text-text">Assistant</p>
            <p className="flex items-center gap-1 text-[7.5px] text-emerald-300">
              <Dot tone="green" /> Online · replies instantly
            </p>
          </div>
          <span className="ml-auto rounded-full border border-white/10 px-1.5 py-px font-mono text-[7px] uppercase text-muted">Concept</span>
        </div>
        <div className="flex flex-col gap-1.5 p-2.5">
          <Bubble side="in">Hi! Do you have a table for 4 tonight?</Bubble>
          <Bubble side="out">Yes — we have 7:30 or 8:15 pm. Which suits you?</Bubble>
          <Bubble side="in">8:15 please.</Bubble>
          <div className="self-end rounded-xl border border-lavender/25 bg-lavender/10 p-2 text-[8.5px] text-text">
            <p className="flex items-center gap-1 text-lavender">
              <Check className="size-2.5" /> Booking confirmed
            </p>
            <p className="mt-0.5 text-text-2">Fri · 8:15 pm · 4 guests</p>
          </div>
          <div className="flex gap-1 self-start rounded-xl bg-white/[0.06] px-2.5 py-2">
            {[0, 1, 2].map((i) => (
              <span key={i} className="typing-dot size-1 rounded-full bg-text-2" style={{ animationDelay: `${i * 150}ms` }} />
            ))}
          </div>
        </div>
        <div className="m-2 mt-0 flex items-center rounded-full border border-white/[0.08] px-2.5 py-1.5 text-[8.5px] text-muted">Type a message…</div>
      </div>
    </div>
  );
}

function Bubble({ side, children }: { side: "in" | "out"; children: React.ReactNode }) {
  return (
    <p
      className={cn(
        "max-w-[85%] rounded-xl px-2.5 py-1.5 text-[9px] leading-snug",
        side === "in" ? "self-start rounded-bl-sm bg-white/[0.06] text-text" : "self-end rounded-br-sm bg-[#2a2140] text-text",
      )}
    >
      {children}
    </p>
  );
}

export function RealEstate({ className }: { className?: string }) {
  const listings = [
    { t: "3 BHK Apartment", l: "Indiranagar", p: "₹1.4 Cr", g: "from-[#2b2a3a] to-[#14131c]" },
    { t: "Villa with garden", l: "Whitefield", p: "₹2.9 Cr", g: "from-[#25302d] to-[#121615]" },
  ];
  return (
    <Frame title="listings / agent-dashboard" className={className}>
      <div className="mb-2 flex items-center gap-1.5">
        <Building2 className="size-3 text-lavender" />
        <p className="text-[11px] font-medium text-text">My listings</p>
        <span className="ml-auto">
          <Pill tone="accent">+ New listing</Pill>
        </span>
      </div>
      <div className="flex flex-col gap-1.5">
        {listings.map((l) => (
          <div key={l.t} className="flex gap-2 rounded-lg border border-white/[0.06] p-1.5">
            <div className={cn("aspect-square w-10 shrink-0 rounded-md bg-gradient-to-br", l.g)} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[9px] text-text">{l.t}</p>
              <p className="text-[7.5px] text-muted">{l.l}</p>
              <p className="mt-0.5 font-mono text-[8.5px] text-text-2">{l.p}</p>
            </div>
            <Pill tone="green">Live</Pill>
          </div>
        ))}
      </div>
      <div className="mt-2 rounded-lg border border-white/[0.06] p-1.5">
        <p className="mb-1 text-[8px] text-muted">Listing form · step 2 of 4</p>
        <div className="flex gap-1">
          {[1, 2, 3, 4].map((s) => (
            <span key={s} className={cn("h-1 flex-1 rounded-full", s <= 2 ? "bg-lavender" : "bg-white/10")} />
          ))}
        </div>
      </div>
    </Frame>
  );
}

/** Small generic table rows used inside other previews. */
export function TableRows({ rows = 4 }: { rows?: number }) {
  return (
    <div className="flex flex-col gap-1.5">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center gap-2">
          <Bar w="18%" />
          <Bar w="34%" className="bg-white/[0.07]" />
          <Bar w="14%" className="ml-auto bg-lavender/30" />
        </div>
      ))}
    </div>
  );
}
