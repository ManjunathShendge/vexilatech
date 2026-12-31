import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { companyNav, legalNav, locationNav, site } from "@/config/site";
import { categories } from "@/content/categories";
import { servicesByCategory } from "@/content/services";
import { projects } from "@/content/projects";
import { Logo } from "@/components/ui/Logo";
import { BackToTop } from "./BackToTop";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden border-t border-line bg-bg">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-lavender/40 to-transparent" />
      <div className="container-x relative pt-20 pb-10 sm:pt-28">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-6 max-w-sm font-display text-2xl leading-snug tracking-tight text-text">
              Software, AI and growth —{" "}
              <span className="serif-i text-text-2">built properly, explained plainly.</span>
            </p>
            <div className="mt-8 flex flex-col gap-1 text-sm text-text-2">
              <a href={`mailto:${site.contact.email}`} className="flex min-h-10 items-center hover:text-text">
                {site.contact.email}
              </a>
              <a href={site.contact.phoneHref} className="flex min-h-10 items-center hover:text-text">
                {site.contact.phone}
              </a>
              <p className="flex min-h-10 items-center text-muted">
                {site.location.city}, {site.location.country} — {site.availability.toLowerCase()}
              </p>
            </div>
            <ul className="mt-6 flex gap-2">
              {site.social.map((s) => (
                <li key={s.href}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 text-sm text-text-2 transition-colors hover:text-text"
                  >
                    {s.label} <ArrowUpRight aria-hidden className="size-3.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-8 lg:grid-cols-4">
            {categories.map((c) => (
              <FooterCol key={c.id} title={c.name}>
                {servicesByCategory(c.id).map((s) => (
                  <FooterLink key={s.slug} href={`/services/${s.slug}`}>
                    {s.short}
                  </FooterLink>
                ))}
              </FooterCol>
            ))}
            <FooterCol title="Company">
              {companyNav.map((l) => (
                <FooterLink key={l.href} href={l.href}>
                  {l.label}
                </FooterLink>
              ))}
              {locationNav.map((l) => (
                <FooterLink key={l.href} href={l.href}>
                  {l.label}
                </FooterLink>
              ))}
            </FooterCol>
            <FooterCol title="Selected work" className="sm:col-span-2 lg:col-span-3">
              <div className="grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
                {projects.map((p) => (
                  <FooterLink key={p.slug} href={`/work/${p.slug}`}>
                    {p.name}
                  </FooterLink>
                ))}
              </div>
            </FooterCol>
          </div>
        </div>

        <div className="mt-20 flex flex-col-reverse items-start justify-between gap-6 border-t border-line pt-8 text-xs text-muted sm:flex-row sm:items-center">
          <p>
            © {year} {site.name}. Founded by {site.founder.name}.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {legalNav.map((l) => (
              <Link key={l.href} href={l.href} className="inline-flex min-h-10 items-center hover:text-text">
                {l.label}
              </Link>
            ))}
            <BackToTop />
          </div>
        </div>
      </div>

      {/* Oversized background wordmark */}
      <p
        aria-hidden
        className="pointer-events-none -mt-6 select-none text-center font-display text-[21vw] leading-[0.8] font-medium tracking-[-0.07em] text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.07)] wordmark-shine"
      >
        {site.shortName.toLowerCase()}
      </p>
    </footer>
  );
}

function FooterCol({ title, children, className }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <p className="eyebrow mb-4">{title}</p>
      <ul className="flex flex-col">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li className="list-none">
      <Link href={href} className="inline-flex min-h-9 items-center text-sm text-text-2 transition-colors hover:text-text">
        {children}
      </Link>
    </li>
  );
}
