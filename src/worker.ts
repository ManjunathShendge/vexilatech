import { createClient } from "@supabase/supabase-js";
import { handleEnquiry } from "@/lib/enquiry-handler";

type Env = { ASSETS: { fetch: (request: Request) => Promise<Response> } };
type ExecutionContext = { waitUntil: (promise: Promise<unknown>) => void };

/**
 * Daily keep-alive: Supabase's free plan pauses projects after a week without database activity,
 * so a cheap count of the enquiries table keeps it awake. Scheduled in wrangler.jsonc (triggers.crons).
 */
async function keepSupabaseAwake() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return console.warn("[keep-alive] Supabase is not configured; skipped.");
  const { count, error } = await createClient(url, key, { auth: { persistSession: false } })
    .from("enquiries")
    .select("id", { count: "exact", head: true });
  if (error) console.error("[keep-alive] Supabase query failed", error.message);
  else console.log("[keep-alive] Supabase is awake; enquiries:", count);
}

/**
 * Cloudflare Worker entry. Pages are static files served straight from the assets store;
 * only /api/* reaches this code (see run_worker_first in wrangler.jsonc).
 */
export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url);
    if (pathname === "/api/enquiry") {
      if (request.method !== "POST") return new Response("Method Not Allowed", { status: 405, headers: { Allow: "POST" } });
      return handleEnquiry(request);
    }
    return env.ASSETS.fetch(request);
  },

  async scheduled(_event: unknown, _env: Env, ctx: ExecutionContext): Promise<void> {
    ctx.waitUntil(keepSupabaseAwake());
  },
};
