import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

export default function config(phase: string): NextConfig {
  const dev = phase === PHASE_DEVELOPMENT_SERVER;
  return {
    // Production builds are plain static files (out/), served by Cloudflare with no server CPU per page.
    // The contact form API runs in src/worker.ts; in dev it is served by app/api/enquiry/route.dev.ts.
    output: dev ? undefined : "export",
    pageExtensions: dev ? ["dev.ts", "tsx", "ts"] : ["tsx", "ts"],
    images: { unoptimized: true },
    turbopack: {
      rules: {
        "*.css": {
          loaders: ["@tailwindcss/turbopack"],
          as: "*.css",
        },
      },
    },
  };
}
