"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Bell, Bot, Box, Calendar, Check, Database, FileText, MessageCircle, Play, RotateCcw, User, UserCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { scenarios, type Artifact, type Scenario } from "./aiDemoData";

const icons = { msg: MessageCircle, bot: Bot, db: Database, cal: Calendar, user: User, bell: Bell, box: Box, doc: FileText, check: Check };
const STEP_MS = 1700;

export function AIWorkflowDemo() {
  const [sid, setSid] = useState(scenarios[0].id);
  const [step, setStep] = useState(-1);
  const [running, setRunning] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const started = useRef(false);
  const reduce = useReducedMotion();
  const sc = scenarios.find((s) => s.id === sid)!;
  const playing = running && step < sc.steps.length - 1;

  const run = useCallback(() => {
    setStep(reduce ? sc.steps.length - 1 : 0);
    setRunning(!reduce);
  }, [reduce, sc.steps.length]);

  // Advance the sequence.
  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setStep((s) => s + 1), STEP_MS);
    return () => clearTimeout(t);
  }, [playing, step]);

  // Autoplay once when the demo first scrolls into view.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !started.current) {
          started.current = true;
          run();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [run]);

  const choose = (id: string) => {
    setSid(id);
    const next = scenarios.find((s) => s.id === id)!;
    setStep(reduce ? next.steps.length - 1 : 0);
    setRunning(!reduce);
  };

  const shown = sc.steps.slice(0, step + 1);
  const activeNode = step >= 0 ? sc.steps[step].node : null;
  const doneNodes = new Set(shown.map((s) => s.node));
  const artifacts = shown.filter((s) => s.artifact).map((s) => s.artifact!);
  const current = step >= 0 ? sc.steps[step] : null;

  return (
    <div ref={rootRef}>
      <div className="mb-6 flex flex-wrap items-center gap-2" role="group" aria-label="Choose a demonstration">
        {scenarios.map((s) => (
          <button
            key={s.id}
            type="button"
            aria-pressed={s.id === sid}
            onClick={() => choose(s.id)}
            className={cn(
              "min-h-11 rounded-full border px-4 text-sm transition-colors",
              s.id === sid ? "border-lavender/40 bg-lavender/10 text-text" : "border-line text-text-2 hover:text-text",
            )}
          >
            {s.label}
          </button>
        ))}
        <button
          type="button"
          onClick={run}
          className="ml-auto inline-flex min-h-11 items-center gap-2 rounded-full bg-text px-5 text-sm font-medium text-black hover:bg-white"
        >
          {step >= 0 && !playing ? <RotateCcw className="size-4" /> : <Play className="size-4" />}
          {step >= 0 && !playing ? "Replay Demo" : "Run Demo"}
        </button>
      </div>

      <div className="panel grid overflow-hidden lg:grid-cols-[1fr_1.1fr_0.9fr]">
        {/* Conversation */}
        <div className="border-b border-line p-5 lg:border-b-0 lg:border-r">
          <p className="eyebrow mb-4 flex items-center gap-2">
            <MessageCircle className="size-3.5" /> {sc.channel}
            <span className="ml-auto rounded-full border border-line px-2 py-0.5 text-[9px]">Simulated</span>
          </p>
          <div className="flex min-h-[19rem] flex-col gap-2" aria-live="polite">
            <AnimatePresence initial={false}>
              {shown
                .filter((s) => s.chat)
                .map((s, i) => (
                  <motion.p
                    key={`${sid}-${i}-${s.chat!.text}`}
                    initial={reduce ? false : { opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className={cn(
                      "max-w-[88%] rounded-2xl px-3.5 py-2.5 text-[0.85rem] leading-snug",
                      s.chat!.from === "user" ? "self-start rounded-bl-md bg-white/[0.06] text-text" : "self-end rounded-br-md bg-[#2a2140] text-text",
                    )}
                  >
                    <span className="sr-only">{s.chat!.from === "user" ? "Customer: " : "Assistant: "}</span>
                    {s.chat!.text}
                  </motion.p>
                ))}
            </AnimatePresence>
            {playing && (
              <span aria-hidden className="flex gap-1 self-end rounded-2xl bg-white/[0.04] px-3 py-2.5">
                {[0, 1, 2].map((i) => (
                  <span key={i} className="typing-dot size-1.5 rounded-full bg-text-2" style={{ animationDelay: `${i * 150}ms` }} />
                ))}
              </span>
            )}
            {step < 0 && <p className="m-auto text-sm text-muted">Press Run Demo to start the simulation.</p>}
          </div>
        </div>

        {/* Workflow */}
        <div className="border-b border-line p-5 lg:border-b-0 lg:border-r">
          <p className="eyebrow mb-4">Agent workflow</p>
          <Workflow sc={sc} activeNode={activeNode} doneNodes={doneNodes} human={!!current?.human} />
          <p className="mt-5 flex min-h-10 items-center gap-2 rounded-xl border border-line bg-white/[0.02] px-3 py-2 font-mono text-[11px] text-text-2" aria-live="polite">
            <span className={cn("size-1.5 rounded-full", playing ? "animate-pulse-dot bg-lavender" : step >= 0 ? "bg-emerald-400" : "bg-white/25")} />
            {current ? current.status : "Idle"}
          </p>
        </div>

        {/* Outputs */}
        <div className="p-5">
          <p className="eyebrow mb-4">What the agent produced</p>
          <div className="flex flex-col gap-2.5">
            <AnimatePresence initial={false}>
              {artifacts.map((a, i) => (
                <motion.div
                  key={`${sid}-a-${i}`}
                  initial={reduce ? false : { opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  <ArtifactCard a={a} />
                </motion.div>
              ))}
            </AnimatePresence>
            {artifacts.length === 0 && <p className="text-sm text-muted">Records, bookings and notifications appear here.</p>}
          </div>
        </div>
      </div>
    </div>
  );
}

function Workflow({ sc, activeNode, doneNodes, human }: { sc: Scenario; activeNode: string | null; doneNodes: Set<string>; human: boolean }) {
  return (
    <ol className="relative flex flex-col gap-2.5">
      {sc.nodes.map((n, i) => {
        const Icon = icons[n.icon];
        const active = n.id === activeNode;
        const done = doneNodes.has(n.id) && !active;
        const nextDone = i < sc.nodes.length - 1 && doneNodes.has(sc.nodes[i + 1].id);
        return (
          <li key={n.id} className="relative flex items-center gap-3">
            {i < sc.nodes.length - 1 && (
              <span aria-hidden className="absolute left-[1.15rem] top-10 h-[calc(100%-1.6rem)] w-px overflow-hidden bg-white/10">
                <span className={cn("absolute inset-0 origin-top bg-lavender transition-transform duration-700", nextDone ? "scale-y-100" : "scale-y-0")} />
                {active && <span className="absolute left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-lavender shadow-[0_0_10px_2px_rgba(196,181,253,0.8)] [animation:pulse-travel_1.4s_linear_infinite]" />}
              </span>
            )}
            <span
              className={cn(
                "relative grid size-9 shrink-0 place-items-center rounded-xl border transition-all duration-500",
                active
                  ? "border-lavender/60 bg-[#1b1530] text-lavender shadow-[0_0_30px_-4px_rgba(139,92,246,0.7)]"
                  : done
                    ? "border-lavender/25 bg-lavender/10 text-lavender"
                    : "border-line bg-card text-muted",
              )}
            >
              <Icon className="size-4" aria-hidden />
            </span>
            <span className={cn("text-sm transition-colors", active ? "text-text" : done ? "text-text-2" : "text-muted")}>{n.label}</span>
            {active && human && (
              <span className="ml-auto inline-flex items-center gap-1 rounded-full border border-amber-300/30 bg-amber-300/10 px-2 py-0.5 text-[10px] text-amber-200">
                <UserCheck className="size-3" /> Human step
              </span>
            )}
            {done && <Check aria-label="done" className="ml-auto size-3.5 text-emerald-300" />}
          </li>
        );
      })}
    </ol>
  );
}

function ArtifactCard({ a }: { a: Artifact }) {
  const base = "rounded-xl border border-line bg-card p-3 text-sm";
  switch (a.kind) {
    case "crm":
      return (
        <div className={base}>
          <p className="mb-1 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted">
            <Database className="size-3" /> CRM lead
            <span className="ml-auto rounded-full bg-rose-400/15 px-1.5 text-rose-300">{a.score}</span>
          </p>
          <p className="text-text">{a.name}</p>
          <p className="text-xs text-text-2">{a.detail}</p>
        </div>
      );
    case "calendar":
      return (
        <div className={base}>
          <p className="mb-2 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted">
            <Calendar className="size-3" /> {a.day}
          </p>
          <div className="flex gap-1.5">
            {a.slots.map((s) => (
              <span key={s} className={cn("rounded-lg border px-2.5 py-1 font-mono text-xs", s === a.picked ? "border-lavender/50 bg-lavender/15 text-text" : "border-line text-text-2")}>
                {s}
              </span>
            ))}
          </div>
        </div>
      );
    case "approval":
      return (
        <div className={cn(base, "border-amber-300/25")}>
          <p className="mb-1 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-amber-200">
            <UserCheck className="size-3" /> Awaiting human approval
          </p>
          <p className="text-text">{a.detail}</p>
        </div>
      );
    case "ticket":
    case "order":
      return (
        <div className={base}>
          <p className="mb-1 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted">
            {a.kind === "ticket" ? <Check className="size-3" /> : <Box className="size-3" />} {a.id}
          </p>
          <p className="text-text-2">{a.detail}</p>
        </div>
      );
    case "notify":
      return (
        <div className={cn(base, "border-emerald-400/20")}>
          <p className="mb-1 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-emerald-300">
            <Bell className="size-3" /> Sent to {a.to}
          </p>
          <p className="text-text-2">{a.detail}</p>
        </div>
      );
  }
}
