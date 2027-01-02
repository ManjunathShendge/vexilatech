"use client";

import { useEffect, useId, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import { track } from "@/lib/attribution";
import { cn } from "@/lib/utils";

export const currencies = ["USD", "INR", "GBP", "AED", "EUR", "AUD", "CAD", "SAR"] as const;
type Currency = (typeof currencies)[number];

type Inputs = {
  enquiries: string;
  missedPct: string;
  conversionPct: string;
  revenue: string;
  recoverablePct: string;
  marginPct: string;
  cost: string;
};

/** Defaults use a cautious 50% recovery; the example button loads the brief's upper-bound scenario. */
const defaults: Inputs = { enquiries: "300", missedPct: "20", conversionPct: "10", revenue: "3000", recoverablePct: "50", marginPct: "", cost: "" };
const example: Inputs = { ...defaults, recoverablePct: "100" };

const num = (v: string) => (v.trim() === "" ? null : Number(v));

/** Pure calculation, kept separate so the formulas shown on the page match the code exactly. */
export function calculate(i: { enquiries: number; missedPct: number; conversionPct: number; revenue: number; recoverablePct: number; marginPct: number | null; cost: number | null }) {
  const missed = i.enquiries * (i.missedPct / 100);
  const recoverable = missed * (i.recoverablePct / 100);
  const customers = recoverable * (i.conversionPct / 100);
  const monthlyRevenue = customers * i.revenue;
  const grossProfit = i.marginPct === null ? null : monthlyRevenue * (i.marginPct / 100);
  const netBenefit = grossProfit !== null && i.cost !== null ? grossProfit - i.cost : null;
  const roi = netBenefit !== null && i.cost !== null && i.cost > 0 ? (netBenefit / i.cost) * 100 : null;
  return { missed, recoverable, customers, monthlyRevenue, annualRevenue: monthlyRevenue * 12, grossProfit, netBenefit, roi };
}

const limits: Record<keyof Inputs, { max?: number; pct?: boolean; optional?: boolean }> = {
  enquiries: { max: 1_000_000 },
  missedPct: { pct: true },
  conversionPct: { pct: true },
  revenue: { max: 100_000_000 },
  recoverablePct: { pct: true },
  marginPct: { pct: true, optional: true },
  cost: { max: 100_000_000, optional: true },
};

function validate(v: Inputs) {
  const errors: Partial<Record<keyof Inputs, string>> = {};
  for (const k of Object.keys(limits) as (keyof Inputs)[]) {
    const n = num(v[k]);
    const l = limits[k];
    if (n === null) {
      if (!l.optional) errors[k] = "Enter a number";
    } else if (!Number.isFinite(n) || n < 0) errors[k] = "Enter zero or a positive number";
    else if (l.pct && n > 100) errors[k] = "Enter a percentage between 0 and 100";
    else if (l.max && n > l.max) errors[k] = "That number is too large";
  }
  return errors;
}

export function MissedLeadCalculator() {
  const [v, setV] = useState<Inputs>(defaults);
  const [currency, setCurrency] = useState<Currency>("USD");
  const started = useRef(false);
  const id = useId();

  const errors = validate(v);
  const valid = Object.keys(errors).length === 0;
  const input = {
    enquiries: num(v.enquiries) ?? 0,
    missedPct: num(v.missedPct) ?? 0,
    conversionPct: num(v.conversionPct) ?? 0,
    revenue: num(v.revenue) ?? 0,
    recoverablePct: num(v.recoverablePct) ?? 0,
    marginPct: num(v.marginPct),
    cost: num(v.cost),
  };
  const r = calculate(input);

  const money = (n: number) => new Intl.NumberFormat("en", { style: "currency", currency, maximumFractionDigits: 0 }).format(n);
  const count = (n: number) => new Intl.NumberFormat("en", { maximumFractionDigits: 1 }).format(n);

  const set = (k: keyof Inputs, value: string) => {
    if (!started.current) {
      started.current = true;
      track("calculator_started", { tool_id: "missed-lead-revenue" });
    }
    setV((p) => ({ ...p, [k]: value }));
  };

  // One "completed" event per session once a valid result has been shown after editing. Only the tool id is sent, never the figures.
  const completed = useRef(false);
  useEffect(() => {
    if (!started.current || completed.current || !valid) return;
    const t = setTimeout(() => {
      completed.current = true;
      track("calculator_completed", { tool_id: "missed-lead-revenue" });
    }, 1500);
    return () => clearTimeout(t);
  }, [v, valid]);

  const sensitivity = [25, 50, 75, 100].map((pct) => ({ pct, revenue: calculate({ ...input, recoverablePct: pct }).monthlyRevenue }));
  const maxRevenue = Math.max(...sensitivity.map((s) => s.revenue), 1);

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-12">
      <form className="panel p-6 sm:p-8" onSubmit={(e) => e.preventDefault()} aria-labelledby={`${id}-inputs`} noValidate>
        <div className="flex items-center justify-between gap-4">
          <h2 id={`${id}-inputs`} className="font-display text-xl tracking-tight text-text">
            Your numbers
          </h2>
          <button type="button" onClick={() => setV(defaults)} className="inline-flex min-h-10 items-center gap-1.5 rounded-full px-3 text-sm text-text-2 hover:text-text">
            <RotateCcw aria-hidden className="size-3.5" /> Reset
          </button>
        </div>

        <div className="mt-6 grid gap-5">
          <div>
            <label htmlFor={`${id}-currency`} className="mb-2 block text-sm text-text">
              Currency
            </label>
            <select id={`${id}-currency`} value={currency} onChange={(e) => setCurrency(e.target.value as Currency)} className={field(false)}>
              {currencies.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <p className="mt-1.5 text-xs text-muted">Changes how figures are shown. No exchange-rate conversion is applied.</p>
          </div>
          <NumberField id={`${id}-enq`} label="Enquiries per month" value={v.enquiries} onChange={(x) => set("enquiries", x)} error={errors.enquiries} />
          <NumberField id={`${id}-missed`} label="Enquiries missed or not followed up" suffix="%" slider value={v.missedPct} onChange={(x) => set("missedPct", x)} error={errors.missedPct} hint="Unanswered calls, late replies, leads nobody owned." />
          <NumberField id={`${id}-recover`} label="Share of missed enquiries you could realistically recover" suffix="%" slider value={v.recoverablePct} onChange={(x) => set("recoverablePct", x)} error={errors.recoverablePct} hint="Be conservative. Some missed enquiries would never have bought." />
          <NumberField id={`${id}-conv`} label="Enquiry-to-customer conversion rate" suffix="%" slider value={v.conversionPct} onChange={(x) => set("conversionPct", x)} error={errors.conversionPct} />
          <NumberField id={`${id}-rev`} label={`Average revenue per customer (${currency})`} value={v.revenue} onChange={(x) => set("revenue", x)} error={errors.revenue} />
          <div className="grid gap-5 border-t border-line pt-5 sm:grid-cols-2">
            <NumberField id={`${id}-margin`} label="Gross profit margin" suffix="%" optional value={v.marginPct} onChange={(x) => set("marginPct", x)} error={errors.marginPct} />
            <NumberField id={`${id}-cost`} label={`Monthly solution cost (${currency})`} optional value={v.cost} onChange={(x) => set("cost", x)} error={errors.cost} />
          </div>
        </div>
        <button type="button" onClick={() => setV(example)} className="mt-6 text-sm text-lavender underline-offset-4 hover:underline">
          Load the illustrative example (100% recovery, upper bound)
        </button>
      </form>

      <div className="lg:sticky lg:top-24 lg:h-fit" aria-live="polite">
        {!valid ? (
          <div className="panel p-8 text-text-2">Fix the highlighted fields to see your estimate.</div>
        ) : (
          <div className="flex flex-col gap-4">
            <div className="panel bg-[radial-gradient(80%_80%_at_50%_0%,rgba(139,92,246,0.16),transparent)] p-6 sm:p-8">
              <p className="eyebrow">Potential monthly revenue</p>
              <p className="mt-3 font-display text-[clamp(2.2rem,5vw,3.4rem)] leading-none tracking-[-0.04em] text-text">{money(r.monthlyRevenue)}</p>
              <p className="mt-3 text-text-2">
                {money(r.annualRevenue)} a year if the same pattern held for 12 months. An estimate, not a forecast.
              </p>
            </div>
            <dl className="grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-line bg-line">
              {[
                ["Missed enquiries", count(r.missed)],
                ["Recoverable", count(r.recoverable)],
                ["Extra customers", count(r.customers)],
              ].map(([k, val]) => (
                <div key={k} className="bg-bg-2 p-4">
                  <dt className="text-xs text-muted">{k}</dt>
                  <dd className="mt-1 font-display text-2xl tracking-tight text-text">{val}</dd>
                </div>
              ))}
            </dl>
            <dl className="panel grid gap-3 p-6 text-sm">
              <Row label="Potential monthly gross profit" value={r.grossProfit === null ? "Add a margin to calculate" : money(r.grossProfit)} />
              <Row label="Monthly investment" value={input.cost === null ? "Not entered" : money(input.cost)} />
              <Row label="Estimated monthly net benefit" value={r.netBenefit === null ? "Needs margin and cost" : money(r.netBenefit)} />
              <Row label="Estimated monthly ROI" value={r.roi === null ? "Needs margin and a cost above zero" : `${count(r.roi)}%`} strong />
            </dl>
            <div className="panel p-6">
              <p className="eyebrow mb-4">Sensitivity: monthly revenue by recovery rate</p>
              <table className="w-full text-sm">
                <caption className="sr-only">Potential monthly revenue at different recovery rates</caption>
                <tbody>
                  {sensitivity.map((s) => (
                    <tr key={s.pct}>
                      <th scope="row" className="w-14 py-1.5 pr-3 text-left font-mono text-xs font-normal text-muted">
                        {s.pct}%
                      </th>
                      <td className="py-1.5">
                        <div className="flex items-center gap-3">
                          <div aria-hidden className="h-2 flex-1 overflow-hidden rounded-full bg-white/[0.05]">
                            <div className={cn("h-full rounded-full", s.pct === input.recoverablePct ? "bg-lavender" : "bg-lavender/40")} style={{ width: `${(s.revenue / maxRevenue) * 100}%` }} />
                          </div>
                          <span className="w-28 text-right tabular-nums text-text">{money(s.revenue)}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Row({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-line pb-3 last:border-0 last:pb-0">
      <dt className="text-text-2">{label}</dt>
      <dd className={cn("text-right", strong ? "font-display text-lg text-text" : "text-text")}>{value}</dd>
    </div>
  );
}

const field = (err: boolean) =>
  cn(
    "w-full rounded-xl border bg-bg/60 px-4 py-3 text-[0.95rem] text-text placeholder:text-muted transition-colors focus:border-lavender/60 focus:outline-none focus:ring-2 focus:ring-lavender/20",
    err ? "border-rose-400/60" : "border-line-strong",
  );

function NumberField({
  id,
  label,
  value,
  onChange,
  error,
  hint,
  suffix,
  slider,
  optional,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  hint?: string;
  suffix?: string;
  slider?: boolean;
  optional?: boolean;
}) {
  const describedBy = [hint && `${id}-hint`, error && `${id}-err`].filter(Boolean).join(" ") || undefined;
  return (
    <div>
      <label htmlFor={id} className="mb-2 flex items-baseline justify-between gap-3 text-sm text-text">
        {label}
        {optional && <span className="text-xs text-muted">Optional</span>}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="-mt-1 mb-2 text-xs text-muted">
          {hint}
        </p>
      )}
      <div className="flex items-center gap-3">
        {slider && (
          <input
            type="range"
            min={0}
            max={100}
            step={1}
            value={Number(value) || 0}
            onChange={(e) => onChange(e.target.value)}
            aria-label={`${label} slider`}
            className="flex-1 accent-[var(--accent)]"
          />
        )}
        <div className={cn("relative", slider ? "w-28" : "w-full")}>
          <input
            id={id}
            type="number"
            inputMode="decimal"
            min={0}
            max={suffix === "%" ? 100 : undefined}
            step="any"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            aria-invalid={!!error}
            aria-describedby={describedBy}
            className={cn(field(!!error), suffix && "pr-9")}
          />
          {suffix && <span aria-hidden className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-sm text-muted">{suffix}</span>}
        </div>
      </div>
      {error && (
        <p id={`${id}-err`} className="mt-1.5 text-xs text-rose-300">
          {error}
        </p>
      )}
    </div>
  );
}
