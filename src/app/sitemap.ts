import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { services } from "@/content/services";
import { projects } from "@/content/projects";
import { posts } from "@/content/posts";
import { locations } from "@/content/locations";
import { industries } from "@/content/industries";
import { tools } from "@/content/tools";

export const dynamic = "force-static";

/**
 * lastmod is only set where we track a real content date (articles, tools). For other pages it is left
 * out rather than stamped with the build date, which search engines learn to ignore.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string) => new URL(p, site.url).toString();
  const pages = ["/", "/services", "/work", "/about", "/ai-solutions", "/industries", "/tools", "/insights", "/contact", "/privacy", "/terms"];
  const latestPost = posts.map((p) => p.updated ?? p.date).sort().at(-1);
  return [
    ...pages.map((p) => ({
      url: u(p),
      ...(p === "/insights" && latestPost ? { lastModified: latestPost } : {}),
      changeFrequency: "monthly" as const,
      priority: p === "/" ? 1 : 0.7,
    })),
    ...locations.map((l) => ({ url: u(`/locations/${l.slug}`), changeFrequency: "monthly" as const, priority: 0.8 })),
    ...services.map((s) => ({ url: u(`/services/${s.slug}`), changeFrequency: "monthly" as const, priority: 0.8 })),
    ...industries.map((i) => ({ url: u(`/industries/${i.slug}`), changeFrequency: "monthly" as const, priority: 0.7 })),
    ...tools.map((t) => ({ url: u(`/tools/${t.slug}`), lastModified: t.updated, changeFrequency: "monthly" as const, priority: 0.7 })),
    ...projects.map((p) => ({ url: u(`/work/${p.slug}`), changeFrequency: "yearly" as const, priority: p.caseStudy ? 0.7 : 0.5 })),
    ...posts.map((p) => ({ url: u(`/insights/${p.slug}`), lastModified: p.updated ?? p.date, changeFrequency: "yearly" as const, priority: 0.6 })),
  ];
}
