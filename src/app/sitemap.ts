import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { services } from "@/content/services";
import { projects } from "@/content/projects";
import { posts } from "@/content/posts";
import { locations } from "@/content/locations";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string) => new URL(p, site.url).toString();
  const pages = ["/", "/services", "/work", "/about", "/ai-solutions", "/industries", "/insights", "/contact", "/privacy", "/terms"];
  return [
    ...pages.map((p) => ({ url: u(p), changeFrequency: "monthly" as const, priority: p === "/" ? 1 : 0.7 })),
    ...locations.map((l) => ({ url: u(`/locations/${l.slug}`), changeFrequency: "monthly" as const, priority: 0.8 })),
    ...services.map((s) => ({ url: u(`/services/${s.slug}`), changeFrequency: "monthly" as const, priority: 0.8 })),
    ...projects.map((p) => ({ url: u(`/work/${p.slug}`), changeFrequency: "yearly" as const, priority: p.caseStudy ? 0.7 : 0.5 })),
    ...posts.map((p) => ({ url: u(`/insights/${p.slug}`), lastModified: p.date, changeFrequency: "yearly" as const, priority: 0.6 })),
  ];
}
