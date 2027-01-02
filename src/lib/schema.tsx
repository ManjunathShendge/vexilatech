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
  image: abs("/opengraph-image.png"),
  email: site.contact.email,
  telephone: site.contact.phone,
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: site.contact.email,
    telephone: site.contact.phone,
    availableLanguage: site.founder.languages,
  },
  founder: { "@id": abs("/#founder") },
  address: {
    "@type": "PostalAddress",
    addressLocality: site.location.city,
    addressRegion: site.location.region,
    addressCountry: site.location.countryCode,
  },
  areaServed: areaServed(),
  sameAs: site.social.map((s) => s.href),
});

/** The founder as a reusable entity: referenced by the organisation and as the author of every article. */
export const founderSchema = (): Schema => ({
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": abs("/#founder"),
  name: site.founder.name,
  jobTitle: site.founder.role,
  url: abs("/about"),
  image: abs("/brand/founder.jpg"),
  knowsLanguage: site.founder.languages,
  worksFor: { "@id": abs("/#organization") },
  sameAs: [site.founder.portfolio, ...site.social.map((s) => s.href)],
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

/** Markets we serve remotely, led by those with documented client work. No local offices are implied. */
const areaServed = () => [
  { "@type": "Country", name: "India" },
  { "@type": "Country", name: "United Arab Emirates" },
  { "@type": "Country", name: "United Kingdom" },
  { "@type": "Country", name: "United States" },
  { "@type": "Place", name: "Europe" },
  { "@type": "Place", name: "Worldwide" },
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

export const articleSchema = (p: { title: string; excerpt: string; date: string; updated?: string; href: string }): Schema => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: p.title,
  description: p.excerpt,
  datePublished: p.date,
  dateModified: p.updated ?? p.date,
  url: abs(p.href),
  mainEntityOfPage: abs(p.href),
  image: abs("/opengraph-image.png"),
  inLanguage: "en",
  author: { "@type": "Person", "@id": abs("/#founder"), name: site.founder.name, url: abs("/about") },
  publisher: { "@id": abs("/#organization") },
});

export const webApplicationSchema = (t: { name: string; description: string; href: string }): Schema => ({
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: t.name,
  description: t.description,
  url: abs(t.href),
  applicationCategory: "BusinessApplication",
  operatingSystem: "Any (runs in the browser)",
  isAccessibleForFree: true,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  provider: { "@id": abs("/#organization") },
});
