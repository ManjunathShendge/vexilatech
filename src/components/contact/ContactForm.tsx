"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { AlertCircle, ArrowLeft, ArrowRight, Check, Loader2 } from "lucide-react";
import { budgets, contactMethods, enquirySchema, stages, stepFields, timelines } from "@/lib/enquiry";
import { getAttribution, track } from "@/lib/attribution";
import { cn } from "@/lib/utils";

type ServiceOption = { slug: string; name: string; category: string };

type FormState = {
  services: string[];
  description: string;
  website: string;
  stage: string;
  timeline: string;
  budget: string;
  name: string;
  email: string;
  company: string;
  phone: string;
  country: string;
  contactMethod: string;
  privacy: boolean;
};

const initial: FormState = {
  services: [],
  description: "",
  website: "",
  stage: "",
  timeline: "",
  budget: "",
  name: "",
  email: "",
  company: "",
  phone: "",
  country: "",
  contactMethod: "",
  privacy: false,
};

const steps = ["What do you need?", "Tell us about your project", "Budget", "Contact details"];

export function ContactForm({ services }: { services: ServiceOption[] }) {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverError, setServerError] = useState("");
  const [hp, setHp] = useState("");
  const startedAt = useRef(0);
  const submissionId = useRef<string | null>(null);
  /** The page on this site the visitor came from, e.g. the service page whose CTA they clicked. */
  const fromPage = useRef("");
  const headingRef = useRef<HTMLHeadingElement>(null);
  const reduce = useReducedMotion();
  const id = useId();

  // Record when the form became interactive and preselect a service from ?service=.
  useEffect(() => {
    startedAt.current = Date.now();
    try {
      const ref = document.referrer ? new URL(document.referrer) : null;
      if (ref && ref.hostname === window.location.hostname) fromPage.current = ref.pathname.slice(0, 200);
    } catch {
      /* malformed referrer */
    }
    const pre = new URLSearchParams(window.location.search).get("service");
    if (pre && services.some((s) => s.slug === pre)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sync from the URL after hydration
      setForm((f) => (f.services.includes(pre) ? f : { ...f, services: [pre] }));
    }
  }, [services]);

  const set = <K extends keyof FormState>(k: K, v: FormState[K]) => {
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k])
      setErrors((e) => {
        const n = { ...e };
        delete n[k];
        return n;
      });
  };

  const validate = (s: number) => {
    const fields = stepFields[s];
    const shape = Object.fromEntries(fields.map((f) => [f, true])) as Record<(typeof fields)[number], true>;
    const res = enquirySchema.pick(shape).safeParse(form);
    if (res.success) return true;
    const next: Record<string, string> = {};
    for (const i of res.error.issues) next[String(i.path[0])] ??= i.message;
    setErrors(next);
    requestAnimationFrame(() => document.getElementById(`${id}-${Object.keys(next)[0]}`)?.focus());
    return false;
  };

  const goTo = (s: number) => {
    setStep(s);
    requestAnimationFrame(() => headingRef.current?.focus());
  };

  const next = () => {
    if (!validate(step)) return;
    if (step === 0) track("form_start", { form_id: "enquiry", service_id: form.services.join(",") });
    goTo(step + 1);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step < steps.length - 1) return next();
    if (status === "submitting" || !validate(step)) return;
    submissionId.current ??= crypto.randomUUID();
    setStatus("submitting");
    setServerError("");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          data: form,
          meta: { submissionId: submissionId.current, startedAt: startedAt.current, hp, attribution: { ...getAttribution(), from: fromPage.current } },
        }),
      });
      const body = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; fieldErrors?: Record<string, string> };
      if (res.ok && body.ok) {
        setStatus("success");
        track("form_submit_success", { form_id: "enquiry", service_id: form.services.join(",") });
        track("generate_lead", { form_id: "enquiry" });
        requestAnimationFrame(() => headingRef.current?.focus());
        return;
      }
      if (body.fieldErrors) {
        setErrors(body.fieldErrors);
        const first = Object.keys(body.fieldErrors)[0];
        const s = stepFields.findIndex((f) => (f as readonly string[]).includes(first));
        if (s >= 0 && s !== step) setStep(s);
      }
      setServerError(body.error ?? "Something went wrong. Please try again.");
      setStatus("error");
    } catch {
      setServerError("We couldn't reach the server. Check your connection and try again.");
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="panel p-8 sm:p-10" role="status">
        <span className="grid size-12 place-items-center rounded-full bg-emerald-400/15 text-emerald-300">
          <Check className="size-6" />
        </span>
        <h2 ref={headingRef} tabIndex={-1} className="mt-6 font-display text-3xl tracking-tight text-text focus:outline-none">
          Thanks, {form.name.split(" ")[0]} — <span className="serif-i">we&rsquo;ve got it.</span>
        </h2>
        <p className="mt-4 leading-relaxed text-text-2">
          Your enquiry has been received. We&rsquo;ll reply by {form.contactMethod.toLowerCase()} — usually within one to two working days —
          with a few questions or a time to talk.
        </p>
        <Link href="/work" className="mt-8 inline-flex min-h-11 items-center gap-1.5 text-sm text-text hover:text-lavender">
          While you wait, browse our work <ArrowRight className="size-4" />
        </Link>
      </div>
    );
  }

  const groups = Array.from(new Set(services.map((s) => s.category)));

  return (
    <form onSubmit={submit} noValidate className="panel relative overflow-hidden p-6 sm:p-8" aria-labelledby={`${id}-title`}>
      {/* Progress */}
      <div className="mb-8">
        <div className="mb-3 flex items-center justify-between font-mono text-[11px] text-muted">
          <span>
            Step {step + 1} of {steps.length}
          </span>
          <span>{steps[step]}</span>
        </div>
        <div className="flex gap-1.5" role="progressbar" aria-valuemin={1} aria-valuemax={steps.length} aria-valuenow={step + 1} aria-label="Form progress">
          {steps.map((_, i) => (
            <span key={i} className="h-1 flex-1 overflow-hidden rounded-full bg-white/10">
              <span className={cn("block h-full origin-left bg-lavender transition-transform duration-500", i <= step ? "scale-x-100" : "scale-x-0")} />
            </span>
          ))}
        </div>
      </div>

      <h2 id={`${id}-title`} ref={headingRef} tabIndex={-1} className="font-display text-2xl tracking-tight text-text focus:outline-none sm:text-3xl">
        {steps[step]}
      </h2>

      {/* Honeypot: hidden from people and assistive tech. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Leave this empty
          <input tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} name="company_website" />
        </label>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={step}
          initial={reduce ? false : { opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          exit={reduce ? undefined : { opacity: 0, x: -16 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6"
        >
          {step === 0 && (
            <fieldset aria-describedby={errors.services ? `${id}-services-err` : undefined}>
              <legend className="mb-5 text-sm text-text-2">Choose everything that applies.</legend>
              <div className="flex flex-col gap-5">
                {groups.map((g) => (
                  <div key={g}>
                    <p className="eyebrow mb-2">{g}</p>
                    <div className="flex flex-wrap gap-2">
                      {services
                        .filter((s) => s.category === g)
                        .map((s, i) => {
                          const on = form.services.includes(s.slug);
                          return (
                            <label
                              key={s.slug}
                              className={cn(
                                "inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-lavender",
                                on ? "border-lavender/50 bg-lavender/10 text-text" : "border-line text-text-2 hover:text-text",
                              )}
                            >
                              <input
                                id={g === groups[0] && i === 0 ? `${id}-services` : undefined}
                                type="checkbox"
                                className="sr-only"
                                checked={on}
                                onChange={() => set("services", on ? form.services.filter((x) => x !== s.slug) : [...form.services, s.slug])}
                              />
                              {on && <Check aria-hidden className="size-3.5 text-lavender" />}
                              {s.name}
                            </label>
                          );
                        })}
                    </div>
                  </div>
                ))}
              </div>
              <FieldError id={`${id}-services-err`} msg={errors.services} />
            </fieldset>
          )}

          {step === 1 && (
            <div className="grid gap-5">
              <Field id={`${id}-description`} label="Project description" error={errors.description} hint="What do you want to build, improve or automate? Who will use it?">
                <textarea
                  id={`${id}-description`}
                  rows={5}
                  value={form.description}
                  onChange={(e) => set("description", e.target.value)}
                  className={input(!!errors.description)}
                  aria-invalid={!!errors.description}
                  aria-describedby={`${id}-description-hint ${errors.description ? `${id}-description-err` : ""}`}
                />
              </Field>
              <Field id={`${id}-website`} label="Existing website" optional error={errors.website}>
                <input
                  id={`${id}-website`}
                  type="url"
                  inputMode="url"
                  placeholder="https://"
                  value={form.website}
                  onChange={(e) => set("website", e.target.value)}
                  className={input(!!errors.website)}
                  aria-invalid={!!errors.website}
                  aria-describedby={errors.website ? `${id}-website-err` : undefined}
                />
              </Field>
              <Choice id={`${id}-stage`} label="Project stage" options={stages} value={form.stage} onChange={(v) => set("stage", v)} error={errors.stage} />
              <Choice id={`${id}-timeline`} label="Desired launch timeline" options={timelines} value={form.timeline} onChange={(v) => set("timeline", v)} error={errors.timeline} />
            </div>
          )}

          {step === 2 && (
            <div>
              <Choice id={`${id}-budget`} label="Approximate budget (USD)" options={budgets} value={form.budget} onChange={(v) => set("budget", v)} error={errors.budget} />
              <p className="mt-4 text-xs leading-relaxed text-muted">
                These are enquiry ranges to help us suggest the right scope — not published prices. Every estimate is confirmed after discovery.
              </p>
            </div>
          )}

          {step === 3 && (
            <div className="grid gap-5 sm:grid-cols-2">
              <TextField id={`${id}-name`} label="Full name" autoComplete="name" value={form.name} onChange={(v) => set("name", v)} error={errors.name} />
              <TextField id={`${id}-email`} label="Business email" type="email" autoComplete="email" value={form.email} onChange={(v) => set("email", v)} error={errors.email} />
              <TextField id={`${id}-company`} label="Company name" optional autoComplete="organization" value={form.company} onChange={(v) => set("company", v)} error={errors.company} />
              <TextField id={`${id}-phone`} label="Phone number" optional type="tel" autoComplete="tel" value={form.phone} onChange={(v) => set("phone", v)} error={errors.phone} />
              <TextField id={`${id}-country`} label="Country" autoComplete="country-name" value={form.country} onChange={(v) => set("country", v)} error={errors.country} />
              <div className="sm:col-span-2">
                <Choice id={`${id}-contactMethod`} label="Preferred communication" options={contactMethods} value={form.contactMethod} onChange={(v) => set("contactMethod", v)} error={errors.contactMethod} />
              </div>
              <div className="sm:col-span-2">
                <label className="flex cursor-pointer items-start gap-3 text-sm text-text-2">
                  <input
                    id={`${id}-privacy`}
                    type="checkbox"
                    checked={form.privacy}
                    onChange={(e) => set("privacy", e.target.checked)}
                    aria-invalid={!!errors.privacy}
                    aria-describedby={errors.privacy ? `${id}-privacy-err` : undefined}
                    className="mt-0.5 size-5 shrink-0 accent-[var(--accent)]"
                  />
                  <span>
                    I agree that my details will be stored and used to respond to this enquiry, as described in the{" "}
                    <Link href="/privacy" className="text-text underline decoration-lavender/50 underline-offset-2">
                      privacy policy
                    </Link>
                    .
                  </span>
                </label>
                <FieldError id={`${id}-privacy-err`} msg={errors.privacy} />
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {status === "error" && serverError && (
        <p role="alert" className="mt-6 flex items-start gap-2 rounded-xl border border-rose-400/30 bg-rose-400/10 px-4 py-3 text-sm text-rose-200">
          <AlertCircle aria-hidden className="mt-0.5 size-4 shrink-0" /> {serverError}
        </p>
      )}

      <div className="mt-8 flex items-center justify-between gap-3 border-t border-line pt-6">
        {step > 0 ? (
          <button type="button" onClick={() => goTo(step - 1)} className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 text-sm text-text-2 hover:text-text">
            <ArrowLeft className="size-4" /> Back
          </button>
        ) : (
          <span />
        )}
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex min-h-12 items-center gap-2 rounded-full bg-text px-6 text-sm font-medium text-black transition-colors hover:bg-white disabled:cursor-wait disabled:opacity-70"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="size-4 animate-spin" /> Sending…
            </>
          ) : step < steps.length - 1 ? (
            <>
              Next <ArrowRight className="size-4" />
            </>
          ) : (
            <>
              Send enquiry <ArrowRight className="size-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}

const input = (err: boolean) =>
  cn(
    "w-full rounded-xl border bg-bg/60 px-4 py-3 text-[0.95rem] text-text placeholder:text-muted transition-colors focus:border-lavender/60 focus:outline-none focus:ring-2 focus:ring-lavender/20",
    err ? "border-rose-400/60" : "border-line-strong",
  );

function FieldError({ id, msg }: { id: string; msg?: string }) {
  if (!msg) return null;
  return (
    <p id={id} className="mt-2 flex items-center gap-1.5 text-sm text-rose-300">
      <AlertCircle aria-hidden className="size-3.5" /> {msg}
    </p>
  );
}

function Field({ id, label, optional, hint, error, children }: { id: string; label: string; optional?: boolean; hint?: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 flex items-baseline justify-between text-sm text-text">
        {label}
        {optional && <span className="text-xs text-muted">Optional</span>}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="-mt-1 mb-2 text-xs text-muted">
          {hint}
        </p>
      )}
      {children}
      <FieldError id={`${id}-err`} msg={error} />
    </div>
  );
}

function TextField({
  id,
  label,
  value,
  onChange,
  error,
  optional,
  type = "text",
  autoComplete,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  optional?: boolean;
  type?: string;
  autoComplete?: string;
}) {
  return (
    <Field id={id} label={label} optional={optional} error={error}>
      <input
        id={id}
        type={type}
        autoComplete={autoComplete}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={input(!!error)}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-err` : undefined}
        required={!optional}
      />
    </Field>
  );
}

function Choice({
  id,
  label,
  options,
  value,
  onChange,
  error,
}: {
  id: string;
  label: string;
  options: readonly string[];
  value: string;
  onChange: (v: string) => void;
  error?: string;
}) {
  return (
    <fieldset aria-describedby={error ? `${id}-err` : undefined}>
      <legend className="mb-2 text-sm text-text">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o, i) => (
          <label
            key={o}
            className={cn(
              "inline-flex min-h-11 cursor-pointer items-center rounded-full border px-4 text-sm transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-lavender",
              value === o ? "border-lavender/50 bg-lavender/10 text-text" : "border-line text-text-2 hover:text-text",
            )}
          >
            <input id={i === 0 ? id : undefined} type="radio" name={id} className="sr-only" checked={value === o} onChange={() => onChange(o)} />
            {o}
          </label>
        ))}
      </div>
      <FieldError id={`${id}-err`} msg={error} />
    </fieldset>
  );
}
