import { site } from "@/config/site";
import type { FAQ } from "@/content/types";

type Schema = Record<string, unknown>;

const abs = (path: string) => new URL(path, site.url).toString();

export function JsonLd({ data }: { data: Schema | Schema[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export const organizationSchema = (): Schema => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": abs("/#organization"),
  name: site.name,
  url: site.url,
  logo: abs("/brand/logo.png"),
  description: site.description,
  email: site.contact.email,
  telephone: site.contact.phone,
  founder: { "@type": "Person", name: site.founder.name, url: site.founder.portfolio },
  address: {
    "@type": "PostalAddress",
    addressLocality: site.location.city,
    addressRegion: site.location.region,
    addressCountry: site.location.countryCode,
  },
  areaServed: areaServed(),
  sameAs: site.social.map((s) => s.href),
});

export const websiteSchema = (): Schema => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": abs("/#website"),
  name: site.name,
  url: site.url,
  publisher: { "@id": abs("/#organization") },
});

export const breadcrumbSchema = (items: { name: string; href: string }[]): Schema => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: item.name,
    item: abs(item.href),
  })),
});

/** Target markets first, then the home market. */
const areaServed = () => [
  { "@type": "Country", name: "United States" },
  { "@type": "Country", name: "United Kingdom" },
  { "@type": "Place", name: "Europe" },
  { "@type": "Country", name: "India" },
];

export const serviceSchema = (s: { name: string; description: string; href: string; category: string; areaServed?: string }): Schema => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: s.name,
  description: s.description,
  serviceType: s.category,
  url: abs(s.href),
  provider: { "@id": abs("/#organization") },
  areaServed: s.areaServed ? { "@type": "Place", name: s.areaServed } : areaServed(),
});

export const faqSchema = (faqs: FAQ[]): Schema => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});

export const articleSchema = (p: { title: string; excerpt: string; date: string; href: string }): Schema => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: p.title,
  description: p.excerpt,
  datePublished: p.date,
  dateModified: p.date,
  url: abs(p.href),
  mainEntityOfPage: abs(p.href),
  author: { "@type": "Person", name: site.founder.name, url: site.founder.portfolio },
  publisher: { "@id": abs("/#organization") },
});
