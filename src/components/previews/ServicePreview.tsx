import {
  Bot,
  Box,
  Check,
  CircleCheck,
  Clock,
  CreditCard,
  FileText,
  Gauge,
  Heart,
  Layers,
  MessageSquare,
  Search,
  Sparkles,
  Truck,
  UserCheck,
} from "lucide-react";
import type { PreviewKind } from "@/content/types";
import { cn } from "@/lib/utils";
import { AreaChart, Bar, Bars, Dot, Frame, Pill } from "./Frame";
import { AgentWorkflow, ChatMobile, CrmDashboard } from "./Interfaces";

/* Concept interfaces with illustrative sample data, one per service. */

export function ServicePreview({ kind, className }: { kind: PreviewKind; className?: string }) {
  const C = map[kind];
  return <C className={className} />;
}

type P = { className?: string };

const map: Record<PreviewKind, (p: P) => React.ReactElement> = {
  browser: ResponsiveBrowser,
  webapp: AdminApp,
  landing: Landing,
  crm: CrmDashboard,
  erp: Erp,
  internal: Approvals,
  saas: Saas,
  agentic: Agentic,
  bot: DocBot,
  chat: ({ className }) => (
    <div className={cn("flex justify-center", className)}>
      <ChatMobile className="w-[15.5rem]" />
    </div>
  ),
  agent: AgentWorkflow,
  seo: Seo,
  geo: Geo,
  social: Social,
};

export function ResponsiveBrowser({ className }: P) {
  return (
    <div className={cn("relative", className)}>
      <div className="mx-auto [animation:resize-cycle_9s_var(--ease-in-out)_infinite]">
        <Frame title="sample-studio.com">
          <div className="mb-2 flex items-center justify-between">
            <span className="h-2 w-10 rounded-full bg-white/25" />
            <span className="flex gap-1.5 max-[22rem]:hidden">
              <Bar w="1.5rem" /> <Bar w="1.5rem" /> <Bar w="1.5rem" />
            </span>
          </div>
          <div className="rounded-lg bg-[radial-gradient(120%_80%_at_50%_0%,rgba(139,92,246,0.25),transparent_60%)] px-3 py-5 text-center">
            <p className="font-display text-[13px] leading-tight text-text">
              Interiors that feel <span className="serif-i">lived in</span>
            </p>
            <span className="mx-auto mt-2 block h-1.5 w-2/3 rounded-full bg-white/10" />
            <span className="mx-auto mt-3 block h-4 w-16 rounded-full bg-text/90" />
          </div>
          <div className="mt-2 grid grid-cols-3 gap-1.5">
            {["from-[#2a2438]", "from-[#1f2a35]", "from-[#30281f]"].map((g) => (
              <span key={g} className={cn("aspect-[4/3] rounded-md bg-gradient-to-br to-[#111]", g)} />
            ))}
          </div>
        </Frame>
      </div>
      <div className="mt-3 flex justify-center gap-1.5 font-mono text-[9px] text-muted">
        <span>Desktop</span>·<span>Tablet</span>·<span>Mobile</span>
      </div>
    </div>
  );
}

function AdminApp({ className }: P) {
  const rows = [
    ["#4821", "Priya N.", "Paid", "green"],
    ["#4820", "James O.", "Pending", "amber"],
    ["#4819", "Mei L.", "Paid", "green"],
    ["#4818", "Kofi A.", "Refunded", "muted"],
  ] as const;
  return (
    <Frame title="portal / bookings" className={className}>
      <div className="mb-2 flex items-center justify-between">
        <p className="text-[11px] font-medium text-text">Bookings</p>
        <span className="flex items-center gap-1 text-[8.5px] text-emerald-300">
          <Dot tone="green" pulse /> Live updates
        </span>
      </div>
      <div className="mb-2 grid grid-cols-4 gap-1">
        {["Today", "Week", "Month", "Custom"].map((t, i) => (
          <span key={t} className={cn("rounded-md py-1 text-center text-[8.5px]", i === 1 ? "bg-white/10 text-text" : "text-muted")}>
            {t}
          </span>
        ))}
      </div>
      <div className="overflow-hidden rounded-lg border border-white/[0.06]">
        <div className="grid grid-cols-[3rem_1fr_auto] gap-2 bg-white/[0.03] px-2 py-1 text-[7.5px] uppercase tracking-wider text-muted">
          <span>ID</span>
          <span>Customer</span>
          <span>Status</span>
        </div>
        {rows.map(([id, n, s, t]) => (
          <div key={id} className="grid grid-cols-[3rem_1fr_auto] items-center gap-2 border-t border-white/[0.05] px-2 py-1.5">
            <span className="font-mono text-[8.5px] text-muted">{id}</span>
            <span className="text-[9px] text-text">{n}</span>
            <Pill tone={t}>{s}</Pill>
          </div>
        ))}
      </div>
      <div className="mt-2 h-10 rounded-lg border border-white/[0.06] p-1.5">
        <Bars values={[30, 45, 38, 60, 52, 75, 68, 88, 70]} />
      </div>
    </Frame>
  );
}

function Landing({ className }: P) {
  return (
    <Frame title="launch.sample.app" className={className}>
      <div className="grid grid-cols-[1.2fr_1fr] gap-2.5">
        <div className="py-2">
          <Pill tone="accent">New · v2.0</Pill>
          <p className="mt-2 font-display text-[14px] leading-tight text-text">
            Invoices that <span className="serif-i">chase themselves</span>
          </p>
          <span className="mt-2 block h-1.5 w-full rounded-full bg-white/10" />
          <span className="mt-1 block h-1.5 w-3/4 rounded-full bg-white/10" />
          <div className="mt-3 flex gap-1.5">
            <span className="h-4 w-14 rounded-full bg-text/90" />
            <span className="h-4 w-12 rounded-full border border-white/15" />
          </div>
        </div>
        <div className="rounded-lg border border-white/[0.08] bg-white/[0.02] p-2">
          <p className="mb-1.5 text-[9px] text-text">Get early access</p>
          {["Work email", "Company"].map((f) => (
            <div key={f} className="mb-1.5 rounded-md border border-white/[0.08] px-1.5 py-1 text-[8px] text-muted">
              {f}
            </div>
          ))}
          <span className="block rounded-md bg-lavender/80 py-1 text-center text-[8.5px] text-black">Join waitlist</span>
        </div>
      </div>
      <div className="mt-2.5 grid grid-cols-3 gap-1.5">
        {[
          ["Visitors", "8,204"],
          ["Sign-ups", "612"],
          ["Variant B", "Leading"],
        ].map(([k, v]) => (
          <div key={k} className="rounded-md border border-white/[0.06] px-1.5 py-1">
            <p className="text-[7.5px] text-muted">{k}</p>
            <p className="text-[9.5px] text-text">{v}</p>
          </div>
        ))}
      </div>
    </Frame>
  );
}

function Erp({ className }: P) {
  const stock = [
    ["Steel brackets", 82, "In stock"],
    ["M8 bolts (box)", 24, "Reorder"],
    ["Pallet wrap", 56, "In stock"],
    ["Hinges, brass", 9, "Low"],
  ] as const;
  return (
    <Frame title="erp / inventory" className={className}>
      <div className="mb-2 flex items-center justify-between">
        <p className="flex items-center gap-1.5 text-[11px] font-medium text-text">
          <Box className="size-3 text-lavender" /> Inventory
        </p>
        <div className="flex gap-1">
          <Pill>Warehouse A</Pill>
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        {stock.map(([n, v, s]) => (
          <div key={n} className="rounded-lg border border-white/[0.06] px-2 py-1.5">
            <div className="mb-1 flex items-center justify-between">
              <span className="text-[9px] text-text">{n}</span>
              <Pill tone={s === "In stock" ? "green" : "amber"}>{s}</Pill>
            </div>
            <span className="block h-1 rounded-full bg-white/[0.06]">
              <span className={cn("block h-full rounded-full", v < 30 ? "bg-amber-300/70" : "bg-lavender/70")} style={{ width: `${v}%` }} />
            </span>
          </div>
        ))}
      </div>
      <div className="mt-2 grid grid-cols-3 gap-1.5 text-[8px]">
        {[
          [Truck, "PO-1182", "In transit"],
          [FileText, "INV-3307", "Sent"],
          [CreditCard, "Billing", "Synced"],
        ].map(([I, a, b], i) => {
          const Icon = I as typeof Truck;
          return (
            <div key={i} className="rounded-md border border-white/[0.06] p-1.5">
              <Icon className="mb-1 size-3 text-text-2" />
              <p className="text-text">{a as string}</p>
              <p className="text-muted">{b as string}</p>
            </div>
          );
        })}
      </div>
    </Frame>
  );
}

function Approvals({ className }: P) {
  const steps = [
    { t: "Expense submitted", who: "R. Iyer", done: true },
    { t: "Manager review", who: "A. Khan", done: true },
    { t: "Finance approval", who: "Pending", done: false, active: true },
    { t: "Payment scheduled", who: "—", done: false },
  ];
  return (
    <Frame title="internal / approvals" className={className}>
      <div className="mb-2.5 flex items-center justify-between">
        <p className="text-[11px] font-medium text-text">Travel reimbursement · #EX-208</p>
      </div>
      <ol className="relative ml-1.5 flex flex-col gap-2.5 border-l border-white/10 pl-3.5">
        {steps.map((s) => (
          <li key={s.t} className="relative">
            <span
              className={cn(
                "absolute -left-[1.2rem] top-0.5 grid size-3 place-items-center rounded-full border",
                s.done ? "border-lavender bg-lavender text-black" : s.active ? "border-lavender bg-bg" : "border-white/20 bg-bg",
              )}
            >
              {s.done && <Check className="size-2" />}
              {s.active && <span className="size-1 animate-pulse-dot rounded-full bg-lavender" />}
            </span>
            <p className={cn("text-[9.5px]", s.done || s.active ? "text-text" : "text-muted")}>{s.t}</p>
            <p className="text-[8px] text-muted">{s.who}</p>
          </li>
        ))}
      </ol>
      <div className="mt-3 flex gap-1.5">
        <span className="flex-1 rounded-md bg-text/90 py-1 text-center text-[8.5px] text-black">Approve</span>
        <span className="flex-1 rounded-md border border-white/15 py-1 text-center text-[8.5px] text-text">Request changes</span>
      </div>
    </Frame>
  );
}

function Saas({ className }: P) {
  const tenants = [
    ["Acme Clinics", "Growth", 42],
    ["Bloom Studio", "Starter", 8],
    ["Kite Freight", "Scale", 130],
  ] as const;
  return (
    <Frame title="admin.sample-saas.io / tenants" className={className}>
      <div className="mb-2 grid grid-cols-3 gap-1.5">
        {[
          ["MRR", "$18.4k"],
          ["Tenants", "214"],
          ["Churn", "1.8%"],
        ].map(([k, v]) => (
          <div key={k} className="rounded-lg border border-white/[0.06] p-1.5">
            <p className="text-[7.5px] text-muted">{k}</p>
            <p className="font-display text-[12px] text-text">{v}</p>
          </div>
        ))}
      </div>
      <div className="mb-2 rounded-lg border border-white/[0.06] p-1.5">
        <AreaChart id="saas" values={[18, 24, 28, 34, 33, 45, 52, 58, 64, 71, 77, 86]} className="h-12" />
      </div>
      <div className="flex flex-col gap-1">
        {tenants.map(([n, plan, seats]) => (
          <div key={n} className="flex items-center gap-2 rounded-md border border-white/[0.05] px-2 py-1">
            <Layers className="size-2.5 text-text-2" />
            <span className="text-[9px] text-text">{n}</span>
            <span className="ml-auto text-[8px] text-muted">{seats} seats</span>
            <Pill tone={plan === "Scale" ? "accent" : "muted"}>{plan}</Pill>
          </div>
        ))}
      </div>
    </Frame>
  );
}

function Agentic({ className }: P) {
  const agents = [
    { n: "Planner", s: "Breaking task into 4 steps", tone: "lavender" as const },
    { n: "Researcher", s: "Querying knowledge base", tone: "blue" as const },
    { n: "Writer", s: "Drafting reply", tone: "muted" as const },
    { n: "Reviewer", s: "Waiting · human approval", tone: "amber" as const },
  ];
  return (
    <Frame title="orchestrator / run-7f3a" className={className}>
      <div className="mb-2 flex items-center justify-between">
        <p className="text-[11px] font-medium text-text">Multi-agent run</p>
        <Pill tone="accent">3 tools · 2 memories</Pill>
      </div>
      <div className="relative grid grid-cols-2 gap-1.5">
        {agents.map((a) => (
          <div key={a.n} className="rounded-lg border border-white/[0.07] bg-white/[0.02] p-2">
            <p className="flex items-center gap-1.5 text-[9.5px] text-text">
              <Dot tone={a.tone} pulse={a.tone !== "muted"} /> {a.n}
            </p>
            <p className="mt-0.5 text-[8px] text-muted">{a.s}</p>
          </div>
        ))}
      </div>
      <div className="mt-2 rounded-lg border border-white/[0.06] bg-black/30 p-2 font-mono text-[8px] leading-relaxed text-text-2">
        <p>
          <span className="text-lavender">→</span> tool.call <span className="text-text">crm.search</span>({"{"} email {"}"})
        </p>
        <p>
          <span className="text-emerald-300">✓</span> 1 record · 182ms
        </p>
        <p>
          <span className="text-amber-200">⏸</span> awaiting approval: send_quote
        </p>
      </div>
    </Frame>
  );
}

function DocBot({ className }: P) {
  const fields = [
    ["Supplier", "Harbour Paper Co."],
    ["Invoice no.", "HP-22019"],
    ["Due date", "14 Feb"],
    ["Total", "$3,412.50"],
  ];
  return (
    <Frame title="bots / invoice-extractor" className={className}>
      <div className="grid grid-cols-[0.9fr_1fr] gap-2">
        <div className="rounded-lg border border-white/[0.08] bg-white/[0.03] p-2">
          <FileText className="mb-1.5 size-3 text-text-2" />
          <div className="flex flex-col gap-1">
            {[90, 60, 75, 40, 85, 55, 70].map((w, i) => (
              <span key={i} className={cn("h-1 rounded-full", i === 3 || i === 5 ? "bg-lavender/50" : "bg-white/10")} style={{ width: `${w}%` }} />
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-1">
          {fields.map(([k, v]) => (
            <div key={k} className="rounded-md border border-white/[0.06] px-1.5 py-1">
              <p className="text-[7.5px] text-muted">{k}</p>
              <p className="text-[9px] text-text">{v}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-2 flex items-center gap-1.5 rounded-md border border-emerald-400/20 bg-emerald-400/5 px-2 py-1 text-[8.5px] text-emerald-300">
        <CircleCheck className="size-3" /> Extracted 4 fields · sent to accounting
      </div>
    </Frame>
  );
}

function Seo({ className }: P) {
  return (
    <Frame title="search-console / overview" className={className}>
      <div className="mb-2 flex items-center gap-1.5 rounded-full border border-white/[0.08] px-2.5 py-1 text-[9px] text-text-2">
        <Search className="size-2.5" /> custom software company bengaluru
      </div>
      <div className="mb-2 rounded-lg border border-white/[0.06] p-2">
        <p className="text-[8px] text-emerald-300">sample-business.com › services</p>
        <p className="text-[10px] text-blue">Custom Software Development — Sample Business</p>
        <span className="mt-1 block h-1 w-full rounded-full bg-white/10" />
        <span className="mt-1 block h-1 w-2/3 rounded-full bg-white/10" />
      </div>
      <div className="grid grid-cols-3 gap-1.5">
        {[
          ["LCP", "1.9s", "green"],
          ["INP", "120ms", "green"],
          ["CLS", "0.04", "green"],
        ].map(([k, v]) => (
          <div key={k} className="rounded-md border border-white/[0.06] p-1.5">
            <p className="flex items-center gap-1 text-[7.5px] text-muted">
              <Gauge className="size-2.5" /> {k}
            </p>
            <p className="text-[10px] text-text">{v}</p>
          </div>
        ))}
      </div>
      <div className="mt-2 rounded-lg border border-white/[0.06] p-1.5">
        <p className="mb-1 text-[7.5px] text-muted">Clicks · sample trend</p>
        <AreaChart id="seo" values={[12, 15, 14, 22, 26, 24, 33, 38, 41, 47, 52, 60]} className="h-10" />
      </div>
    </Frame>
  );
}

function Geo({ className }: P) {
  return (
    <Frame title="ai-answer / preview" className={className}>
      <div className="mb-2 self-end rounded-xl rounded-br-sm bg-white/[0.06] px-2.5 py-1.5 text-[9px] text-text">
        Who builds CRM software for small clinics?
      </div>
      <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-2">
        <p className="mb-1 flex items-center gap-1 text-[8.5px] text-lavender">
          <Sparkles className="size-2.5" /> AI answer
        </p>
        <p className="text-[9px] leading-relaxed text-text-2">
          Several firms offer this. One option is <span className="text-text">Sample Co.</span>, which publishes clear service pages on
          clinic CRMs, including WhatsApp reminders
          <sup className="ml-0.5 rounded bg-lavender/20 px-0.5 text-[7px] text-lavender">1</sup> and patient records
          <sup className="ml-0.5 rounded bg-lavender/20 px-0.5 text-[7px] text-lavender">2</sup>.
        </p>
        <div className="mt-2 flex flex-wrap gap-1">
          <Pill tone="accent">1 · sample.com/crm</Pill>
          <Pill>2 · sample.com/faq</Pill>
        </div>
      </div>
      <div className="mt-2 grid grid-cols-2 gap-1.5">
        {[
          ["Entity data", "Consistent"],
          ["Structured data", "Valid"],
        ].map(([k, v]) => (
          <div key={k} className="flex items-center justify-between rounded-md border border-white/[0.06] px-1.5 py-1">
            <span className="text-[8px] text-muted">{k}</span>
            <span className="text-[8.5px] text-emerald-300">{v}</span>
          </div>
        ))}
      </div>
    </Frame>
  );
}

function Social({ className }: P) {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  const posts: Record<number, string> = { 0: "Reel", 2: "Carousel", 3: "Story", 4: "Post" };
  return (
    <Frame title="social / content-calendar" className={className}>
      <div className="mb-2 grid grid-cols-5 gap-1">
        {days.map((d, i) => (
          <div key={d} className="rounded-md border border-white/[0.06] p-1">
            <p className="text-[7.5px] text-muted">{d}</p>
            {posts[i] ? (
              <div className={cn("mt-1 rounded px-1 py-1.5 text-[7.5px]", i === 2 ? "bg-lavender/20 text-lavender" : "bg-white/[0.06] text-text")}>
                {posts[i]}
              </div>
            ) : (
              <div className="mt-1 h-[22px] rounded border border-dashed border-white/10" />
            )}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-[1fr_auto] gap-2 rounded-lg border border-white/[0.06] p-2">
        <div>
          <p className="text-[7.5px] text-muted">Engagement · sample</p>
          <div className="mt-1 h-10">
            <Bars values={[35, 50, 42, 66, 58, 80, 72]} />
          </div>
        </div>
        <div className="flex flex-col justify-between text-[8.5px]">
          <span className="flex items-center gap-1 text-text">
            <Heart className="size-2.5 text-lavender" /> 2.4k
          </span>
          <span className="flex items-center gap-1 text-text">
            <MessageSquare className="size-2.5 text-text-2" /> 318
          </span>
          <span className="flex items-center gap-1 text-text">
            <UserCheck className="size-2.5 text-text-2" /> 46 leads
          </span>
        </div>
      </div>
      <p className="mt-2 flex items-center gap-1 text-[8px] text-muted">
        <Clock className="size-2.5" /> Next post scheduled · Wed 6:30 pm
        <Bot className="ml-auto size-2.5" />
      </p>
    </Frame>
  );
}
