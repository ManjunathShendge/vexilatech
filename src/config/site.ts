/**
 * Company-wide settings. Change the name, contact details and links here —
 * every page, the footer, metadata and structured data read from this file.
 */
export const site = {
  name: "Vexila Tech",
  shortName: "Vexila",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://vexilatech.com",
  tagline: "Software, AI and digital growth for businesses that want to move faster.",
  description:
    "Vexila Tech is a founder-led software studio in Bengaluru, India, building websites, custom business software, SaaS products and AI automation for businesses worldwide, with client work in India, the UAE, the UK and the US.",
  founder: {
    name: "Manjunath P Shendge",
    role: "Founder & Software Engineer",
    portfolio: "https://manjudev.netlify.app/",
    languages: ["English", "Hindi", "Marathi", "Konkani", "Kannada"],
  },
  location: { city: "Bengaluru", region: "Karnataka", country: "India", countryCode: "IN" },
  availability: "Working with businesses worldwide",
  contact: {
    email: "hello@vexilatech.com",
    phone: "+91 81809 50332",
    phoneHref: "tel:+918180950332",
    /** Set NEXT_PUBLIC_WHATSAPP (digits only, e.g. 918180950332) to show WhatsApp links. */
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "",
    /** Optional scheduling link, e.g. a Cal.com or Calendly URL. */
    booking: process.env.NEXT_PUBLIC_BOOKING_URL ?? "",
  },
  social: [
    { label: "GitHub", href: "https://github.com/ManjunathShendge" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/manjunath-shendge-0a440b250/" },
  ],
} as const;

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Our Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/insights" },
] as const;

export const companyNav = [
  { label: "About", href: "/about" },
  { label: "Our Work", href: "/work" },
  { label: "AI & Automation", href: "/ai-solutions" },
  { label: "Industries", href: "/industries" },
  { label: "Free Tools", href: "/tools" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
] as const;

export const locationNav = [
  { label: "United States", href: "/locations/united-states" },
  { label: "UK & Europe", href: "/locations/europe" },
] as const;

export const legalNav = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms and Conditions", href: "/terms" },
] as const;

export const whatsappHref = (text?: string) =>
  site.contact.whatsapp
    ? `https://wa.me/${site.contact.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`
    : "";
