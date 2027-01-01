import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, Clock } from "lucide-react";
import { getLocation, locations } from "@/content/locations";
import { getProject } from "@/content/projects";
import { getService } from "@/content/services";
import { pageMeta } from "@/lib/utils";
import { JsonLd, serviceSchema } from "@/lib/schema";
import { PageHero } from "@/components/layout/PageHero";
import { Button } from "@/components/ui/Button";
import { bookingHref } from "@/components/ui/BookCall";
import { SectionHeading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { ProjectVisual } from "@/components/work/ProjectVisual";
import { FinalCTA } from "@/components/home/FinalCTA";
import { TimeOverlap } from "@/components/locations/TimeOverlap";

export function generateStaticParams() {
  return locations.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: PageProps<"/locations/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const l = getLocation(slug);
  if (!l) return {};
  return pageMeta({ title: l.seo.title, description: l.seo.description, path: `/locations/${l.slug}` });
}

export default async function LocationPage({ params }: PageProps<"/locations/[slug]">) {
  const { slug } = await params;
  const l = getLocation(slug);
  if (!l) notFound();

  const services = l.services.map(getService).filter((s) => s !== undefined);
  const projects = [...l.regionProjects, ...l.moreProjects].map(getProject).filter((p) => p !== undefined);
  const featured = projects.slice(0, 2);
  const rest = projects.slice(2);

  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: l.seo.title,
          description: l.seo.description,
          href: `/locations/${l.slug}`,
          category: "Software development",
          areaServed: l.name,
        })}
      />
      <PageHero
        crumbs={[{ name: l.name, href: `/locations/${l.slug}` }]}
        eyebrow={l.hero.eyebrow}
        title={l.hero.title}
        italic={l.hero.italic}
        lede={l.hero.lede}
        aside={<TimeOverlap zones={l.zones} />}
      >
        <div className="flex flex-wrap gap-3">
          <Button href="/contact">
            Start a project
          </Button>
          {bookingHref && (
            <Button href={bookingHref} variant="secondary" external>
              Book a 30-min call
            </Button>
          )}
          <Button href="/work" variant={bookingHref ? "ghost" : "secondary"}>
            See our work
          </Button>
        </div>
      </PageHero>

      <section className="pb-16 pt-2">
        <div className="container-x">
          <Reveal className="panel flex items-start gap-4 p-5 sm:p-6">
            <Clock aria-hidden className="mt-0.5 size-5 shrink-0 text-lavender" />
            <p className="text-text-2">{l.overlapNote}</p>
          </Reveal>
        </div>
      </section>

      <section className="section-y border-t border-line/60">
        <div className="container-x">
          <SectionHeading eyebrow="Working together" title={"How it works\nacross time zones."} italic="across time zones." className="mb-12" />
          <div className="grid gap-4 md:grid-cols-2">
            {l.working.map((w, i) => (
              <Reveal key={w.title} delay={(i % 2) * 80} className="panel p-6 sm:p-8">
                <span className="font-mono text-[11px] text-lavender/80">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 font-display text-xl tracking-tight text-text">{w.title}</h3>
                <p className="mt-2 leading-relaxed text-text-2">{w.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y border-t border-line/60 bg-bg-2/50">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow={l.compliance.eyebrow} title={l.compliance.title} italic={l.compliance.italic} lede={l.compliance.lede} size="md" />
          </div>
          <ul className="grid gap-3 lg:col-span-7">
            {l.compliance.items.map((c, i) => (
              <Reveal as="li" key={c.title} delay={i * 60} className="flex items-start gap-4 rounded-2xl border border-line bg-bg px-5 py-5">
                <Check aria-hidden className="mt-1 size-4 shrink-0 text-lavender" />
                <div>
                  <p className="text-text">{c.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-text-2">{c.body}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-y border-t border-line/60">
        <div className="container-x">
          <SectionHeading eyebrow="Services" title={`What ${l.market} clients\nask us to build.`} italic="ask us to build." className="mb-12" />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 3) * 60}>
                <Link href={`/services/${s.slug}`} className="group panel flex h-full flex-col p-6 transition-colors hover:border-lavender/40">
                  <div className="flex items-start justify-between gap-4">
                    <p className="font-display text-lg tracking-tight text-text">{s.name}</p>
                    <ArrowUpRight aria-hidden className="size-4 shrink-0 text-text-2 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lavender" />
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-text-2">{s.summary}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y border-t border-line/60 bg-bg-2/50">
        <div className="container-x">
          <SectionHeading eyebrow="Proof" title={"Work for clients\nin the region."} italic="in the region." className="mb-12" />
          <div className="grid gap-6 md:grid-cols-2">
            {featured.map((p) => (
              <Link key={p.slug} href={`/work/${p.slug}`} className="group block">
                <ProjectVisual project={p} sizes="(min-width: 768px) 45vw, 95vw" className="aspect-[16/9] rounded-2xl border border-line" />
                <div className="mt-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-mono text-[11px] text-muted">
                      {p.classification}
                      {p.clientLocation ? ` · ${p.clientLocation}` : ""}
                    </p>
                    <p className="font-display text-xl tracking-tight text-text group-hover:text-lavender">{p.name}</p>
                    <p className="mt-1 text-sm text-text-2">{p.tagline}</p>
                  </div>
                  <ArrowUpRight aria-hidden className="size-5 shrink-0 text-text-2" />
                </div>
              </Link>
            ))}
          </div>
          {rest.length > 0 && (
            <p className="mt-10 text-sm text-text-2">
              Also from our portfolio:{" "}
              {rest.map((p, i, arr) => (
                <span key={p.slug}>
                  <Link href={`/work/${p.slug}`} className="text-text underline decoration-line underline-offset-4 hover:text-lavender">
                    {p.name}
                  </Link>
                  {p.clientLocation ? ` (${p.clientLocation})` : ""}
                  {i < arr.length - 1 ? ", " : "."}
                </span>
              ))}
            </p>
          )}
        </div>
      </section>

      <section className="section-y border-t border-line/60">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="FAQ" title={"Questions from\n" + `${l.market} clients.`} italic={`${l.market} clients.`} size="md" />
          </div>
          <div className="lg:col-span-8">
            <FAQAccordion faqs={l.faqs} />
          </div>
        </div>
      </section>

      <FinalCTA
        title={"Planning a project?\nLet's talk."}
        italic="Let's talk."
        text={`Tell us what you're building. We usually reply within one to two working days with questions, an approach and a rough estimate in ${l.slug === "europe" ? "euros or pounds" : "US dollars"}.`}
      />
    </>
  );
}
