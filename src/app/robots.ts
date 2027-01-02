import type { MetadataRoute } from "next";
import { site } from "@/config/site";

export const dynamic = "force-static";

/**
 * Public marketing content is open to every crawler, including AI search and assistant crawlers
 * (OAI-SearchBot, ChatGPT-User, PerplexityBot, Claude-SearchBot, Google-Extended, etc.), because being
 * understood by AI search is a goal of this site. To opt out of model training only, add rules such as
 * { userAgent: "GPTBot", disallow: "/" } here; that does not affect Google or Bing search.
 * /api/ holds only the enquiry endpoint, which is protected by validation and rate limiting, not by this file.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }],
    sitemap: new URL("/sitemap.xml", site.url).toString(),
  };
}
