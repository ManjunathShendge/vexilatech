import { ArrowUpRight, CalendarDays, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { site, whatsappHref } from "@/config/site";
import { categoryById } from "@/content/categories";
import { services } from "@/content/services";
import { pageMeta } from "@/lib/utils";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata = pageMeta({
  title: "Contact — Start a Project",
  description: `Tell ${site.name} what you want to build, improve or automate. Websites, business software, SaaS, AI agents and SEO — enquiries from anywhere in the world.`,
  path: "/contact",
});

export default function ContactPage() {
  const wa = whatsappHref("Hi! I'd like to discuss a project.");
  const options = services.map((s) => ({ slug: s.slug, name: s.short, category: categoryById[s.category].name }));
  const details = [
    { icon: Mail, label: "Email", value: site.contact.email, href: `mailto:${site.contact.email}` },
    { icon: Phone, label: "Phone", value: site.contact.phone, href: site.contact.phoneHref },
    ...(wa ? [{ icon: MessageCircle, label: "WhatsApp", value: "Message us", href: wa }] : []),
    { icon: MapPin, label: "Location", value: `${site.location.city}, ${site.location.country} · ${site.availability}` },
    ...(site.contact.booking ? [{ icon: CalendarDays, label: "Book a call", value: "Pick a time that suits you", href: site.contact.booking }] : []),
  ];

  return (
    <section className="relative isolate overflow-hidden pb-24 pt-32 sm:pb-32 sm:pt-40">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/4 top-0 h-[36rem] w-[44rem] -translate-x-1/2 bg-[radial-gradient(50%_100%_at_50%_0%,rgba(196,181,253,0.16),transparent_70%)]" />
        <div className="noise absolute inset-0" />
      </div>
      <div className="container-x">
        <Breadcrumbs items={[{ name: "Contact", href: "/contact" }]} />
        <div className="grid gap-14 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
          <div>
            <p className="eyebrow intro-rise mb-5">Start a project</p>
            <h1 className="display-lg intro-rise text-gradient" style={{ "--d": "60ms" } as React.CSSProperties}>
              Let&rsquo;s talk about <span className="serif-i">what you&rsquo;re building.</span>
            </h1>
            <p className="intro-rise mt-6 max-w-md text-lg leading-relaxed text-text-2" style={{ "--d": "140ms" } as React.CSSProperties}>
              A few questions, about two minutes. You&rsquo;ll hear back from the person who would actually build it — with questions, not a
              sales script.
            </p>
            <ul className="mt-10 flex flex-col divide-y divide-line border-y border-line">
              {details.map((d) => {
                const inner = (
                  <>
                    <d.icon aria-hidden className="size-4 shrink-0 text-lavender" />
                    <span className="w-24 shrink-0 font-mono text-[11px] uppercase tracking-wider text-muted">{d.label}</span>
                    <span className="min-w-0 break-words text-text">{d.value}</span>
                    {d.href && <ArrowUpRight aria-hidden className="ml-auto size-4 shrink-0 text-text-2" />}
                  </>
                );
                return (
                  <li key={d.label}>
                    {d.href ? (
                      <a
                        href={d.href}
                        {...(d.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="flex min-h-14 items-center gap-4 py-3 transition-colors hover:text-lavender"
                      >
                        {inner}
                      </a>
                    ) : (
                      <div className="flex min-h-14 items-center gap-4 py-3">{inner}</div>
                    )}
                  </li>
                );
              })}
            </ul>
            <ul className="mt-6 flex gap-2">
              {site.social.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="glass inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 text-sm text-text-2 hover:text-text">
                    {s.label} <ArrowUpRight aria-hidden className="size-3.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="intro-rise" style={{ "--d": "200ms" } as React.CSSProperties}>
            <ContactForm services={options} />
          </div>
        </div>
      </div>
    </section>
  );
}
