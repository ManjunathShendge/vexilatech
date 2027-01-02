import { createClient } from "@supabase/supabase-js";
import { Resend } from "resend";
import { site } from "@/config/site";
import { services } from "@/content/services";
import { enquirySchema, metaSchema, type Attribution, type Enquiry } from "@/lib/enquiry";

const MIN_FILL_MS = 3000;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

// Best-effort per-instance rate limit. For multi-region production traffic, back this with a shared store.
const hits = new Map<string, number[]>();
function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

const json = (status: number, body: Record<string, unknown>) => Response.json(body, { status });

/** Handles a contact-form POST. Served by the Cloudflare Worker in production and by a dev-only route locally. */
export async function handleEnquiry(request: Request) {
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return json(400, { ok: false, error: "Invalid request." });
  }

  const meta = metaSchema.safeParse((raw as { meta?: unknown })?.meta);
  if (!meta.success) return json(400, { ok: false, error: "Invalid request." });

  // Honeypot filled or submitted implausibly fast: pretend nothing happened, store nothing.
  if (meta.data.hp || Date.now() - meta.data.startedAt < MIN_FILL_MS) {
    return json(400, { ok: false, error: "We couldn't accept this submission. Please try again." });
  }

  const ip =
    request.headers.get("cf-connecting-ip") || request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) return json(429, { ok: false, error: "Too many submissions. Please wait a few minutes and try again." });

  const parsed = enquirySchema.safeParse((raw as { data?: unknown })?.data);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      fieldErrors[key] ??= issue.message;
    }
    return json(422, { ok: false, error: "Please check the highlighted fields.", fieldErrors });
  }
  const data = parsed.data;
  const validSlugs = new Set(services.map((s) => s.slug));
  if (!data.services.every((s) => validSlugs.has(s))) return json(422, { ok: false, error: "Unknown service selected." });

  const unavailable = `Our enquiry form is temporarily unavailable. Please email ${site.contact.email} instead.`;
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const canStore = !!(url && key);
  const canNotify = !!(process.env.RESEND_API_KEY && process.env.ENQUIRY_NOTIFY_TO && process.env.ENQUIRY_FROM_EMAIL);
  // With neither storage nor email configured the enquiry would be lost, so refuse it.
  if (!canStore && !canNotify) {
    console.error("[enquiry] Neither Supabase nor Resend is configured; enquiry was not accepted.");
    return json(503, { ok: false, error: unavailable });
  }

  if (canStore) {
    const supabase = createClient(url!, key!, { auth: { persistSession: false } });
    const row = {
      submission_id: meta.data.submissionId,
      services: data.services,
      description: data.description,
      website: data.website || null,
      stage: data.stage,
      timeline: data.timeline,
      budget: data.budget,
      name: data.name,
      email: data.email,
      company: data.company || null,
      phone: data.phone || null,
      country: data.country,
      contact_method: data.contactMethod,
      privacy_accepted_at: new Date().toISOString(),
      user_agent: request.headers.get("user-agent")?.slice(0, 300) ?? null,
    };
    let { error } = await supabase.from("enquiries").insert({ ...row, attribution: meta.data.attribution ?? null });
    // PGRST204 = unknown column: migration 0003 (attribution) hasn't been applied yet. Keep the lead, drop the source.
    if (error?.code === "PGRST204") {
      console.warn("[enquiry] attribution column missing; run supabase/migrations/0003_enquiries_attribution.sql");
      ({ error } = await supabase.from("enquiries").insert(row));
    }

    if (error) {
      // 23505 = unique violation on submission_id: the same attempt was already stored.
      if (error.code === "23505") return json(200, { ok: true, duplicate: true });
      console.error("[enquiry] insert failed", error.message);
      return json(500, { ok: false, error: `Something went wrong saving your enquiry. Please try again or email ${site.contact.email}.` });
    }
  }

  if (canNotify) {
    const sent = await notify(data, meta.data.submissionId, meta.data.attribution);
    // Stored enquiries are safe even if the email fails; email-only enquiries are not.
    if (!sent && !canStore) {
      return json(500, { ok: false, error: `Something went wrong sending your enquiry. Please try again or email ${site.contact.email}.` });
    }
  }
  await confirm(data, meta.data.submissionId);
  return json(201, { ok: true });
}

const serviceNames = (slugs: string[]) => slugs.map((s) => services.find((x) => x.slug === s)?.name ?? s);

/** "A", "A and B", "A, B and C" */
const listOf = (items: string[]) => (items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items.at(-1)}`);

/**
 * Sends the visitor a "we've received your enquiry" email from the Resend template whose ID is in
 * ENQUIRY_CONFIRM_TEMPLATE_ID (copy is edited in Resend, not here). Never fails the request.
 * Deliberately carries only the first name and chosen services, never the visitor's free text,
 * so the form can't be used to send arbitrary content to someone else's address.
 */
async function confirm(d: Enquiry, submissionId: string) {
  const apiKey = process.env.RESEND_API_KEY;
  const templateId = process.env.ENQUIRY_CONFIRM_TEMPLATE_ID;
  if (!apiKey || !templateId) return;

  const firstName = d.name.split(/\s+/)[0].replace(/[<>&"]/g, "").slice(0, 40);
  const { data, error } = await new Resend(apiKey).emails
    .send(
      {
        to: d.email,
        template: { id: templateId, variables: { VISITOR_NAME: firstName || "there", SERVICES: listOf(serviceNames(d.services)) } },
      },
      { idempotencyKey: `enquiry-confirm/${submissionId}` },
    )
    .catch((e: unknown) => ({ data: null, error: { name: "network_error", message: String(e) } }));
  if (error) console.error("[enquiry] confirmation failed", error.name, error.message);
  else console.log("[enquiry] confirmation sent", data?.id);
}

/** "google / organic · campaign · landed on /services/seo" */
const touchLabel = (t?: NonNullable<Attribution["first"]>) =>
  t ? [`${t.source} / ${t.medium}`, t.campaign, `landed on ${t.landing}`].filter(Boolean).join(" · ") : "—";

/** Emails the enquiry to the team. Returns false if Resend rejected it. */
async function notify(d: Enquiry, submissionId: string, a?: Attribution): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_NOTIFY_TO;
  const from = process.env.ENQUIRY_FROM_EMAIL;
  if (!apiKey || !to || !from) return false;

  const names = serviceNames(d.services).join(", ");
  const rows: [string, string][] = [
    ["Name", d.name],
    ["Email", d.email],
    ["Company", d.company || "—"],
    ["Phone", d.phone || "—"],
    ["Country", d.country],
    ["Preferred contact", d.contactMethod],
    ["Services", names],
    ["Stage", d.stage],
    ["Timeline", d.timeline],
    ["Budget", d.budget],
    ["Website", d.website || "—"],
    ["Came from page", a?.from || "—"],
    ["Latest source", touchLabel(a?.last)],
    ["First source", touchLabel(a?.first)],
  ];
  const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const html = `<h2>New enquiry</h2><table>${rows
    .map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#666">${k}</td><td>${esc(v)}</td></tr>`)
    .join("")}</table><h3>Project</h3><p style="white-space:pre-wrap">${esc(d.description)}</p>`;

  // The idempotency key stops a retried submission from emailing twice. The SDK returns errors rather than throwing.
  const { data, error } = await new Resend(apiKey).emails
    .send(
      {
        from,
        to: to.split(",").map((x) => x.trim()),
        replyTo: d.email,
        subject: `New enquiry: ${names} — ${d.name}`,
        html,
      },
      { idempotencyKey: `enquiry/${submissionId}` },
    )
    .catch((e: unknown) => ({ data: null, error: { name: "network_error", message: String(e) } }));
  if (error) {
    console.error("[enquiry] notification failed", error.name, error.message);
    return false;
  }
  console.log("[enquiry] notification sent", data?.id);
  return true;
}
