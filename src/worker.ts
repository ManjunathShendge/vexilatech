import { handleEnquiry } from "@/lib/enquiry-handler";

type Env = { ASSETS: { fetch: (request: Request) => Promise<Response> } };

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
};
