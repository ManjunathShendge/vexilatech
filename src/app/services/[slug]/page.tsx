import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Minus } from "lucide-react";
import { getService, services } from "@/content/services";
import { categoryById } from "@/content/categories";
import { getProject } from "@/content/projects";
import { aiComparison, geoExplainer } from "@/content/services-b";
import { JsonLd, serviceSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/utils";
import { PageHero } from "@/components/layout/PageHero";
import { Button, TextLink } from "@/components/ui/Button";
import { BookCallLink } from "@/components/ui/BookCall";
import { SectionHeading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { Spotlight } from "@/components/ui/Spotlight";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { ServicePreview } from "@/components/previews/ServicePreview";
import { ProjectVisual } from "@/components/work/ProjectVisual";
import { FinalCTA } from "@/components/home/FinalCTA";
import { AIComparison } from "@/components/service/AIComparison";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return pageMeta({ title: s.seo.title, description: s.seo.description, path: `/services/${s.slug}` });
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const cat = categoryById[s.category];
  const related = s.related.map(getService).filter((x) => x !== undefined);
  const projects = s.relatedProjects.map(getProject).filter((x) => x !== undefined);

  return (
    <>
      <JsonLd data={serviceSchema({ name: s.name, description: s.seo.description, href: `/services/${s.slug}`, category: cat.name })} />

      {/* 1. Hero */}
      <PageHero
        crumbs={[
          { name: "Services", href: "/services" },
          { name: s.name, href: `/services/${s.slug}` },
        ]}
        eyebrow={`${s.number} · ${cat.name}`}
        title={s.hero.title}
        italic={s.hero.italic}
        lede={s.hero.lede}
        aside={
          <div aria-hidden className="flex w-full justify-center [perspective:1400px] lg:justify-end">
            <div className="animate-float w-full max-w-[31rem] [transform:rotateY(-8deg)_rotateX(2deg)]">
              <ServicePreview kind={s.preview} className="w-full" />
            </div>
          </div>
        }
      >
        <div className="flex flex-col gap-3 xs:flex-row">
          <Button href={`/contact?service=${s.slug}`} arrow="diagonal" size="lg">
            Discuss {s.short}
          </Button>
          <Button href="#deliverables" variant="secondary" size="lg">
            What&rsquo;s included
          </Button>
        </div>
        <BookCallLink className="mt-3" />
      </PageHero>

      {/* 2–3. Problem + overview */}
      <section className="section-y border-t border-line/60">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal as="p" className="eyebrow mb-5">
              The problem
            </Reveal>
            <Reveal as="h2" delay={60} className="display-md text-gradient">
              {s.problem.heading}
            </Reveal>
            <Reveal as="p" delay={120} className="mt-5 leading-relaxed text-text-2">
              {s.problem.body}
            </Reveal>
            <ul className="mt-8 flex flex-col gap-2">
              {s.problem.pains.map((p, i) => (
                <Reveal as="li" key={p} delay={140 + i * 50} className="flex items-start gap-3 rounded-xl border border-line bg-white/[0.015] px-4 py-3 text-sm text-text-2">
                  <Minus aria-hidden className="mt-0.5 size-4 shrink-0 text-rose-300/80" />
                  {p}
                </Reveal>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal as="p" className="eyebrow mb-5">
              How we approach it
            </Reveal>
            {s.overview.map((p, i) => (
              <Reveal as="p" key={i} delay={60 + i * 60} className={i === 0 ? "font-display text-2xl leading-snug tracking-tight text-text" : "mt-6 text-lg leading-relaxed text-text-2"}>
                {p}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Deliverables */}
      <section id="deliverables" className="section-y border-t border-line/60 bg-bg-2/50">
        <div className="container-x">
          <SectionHeading eyebrow="Deliverables" title="What we can deliver" italic="deliver" className="mb-12" />
          <ul className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {s.deliverables.map((d, i) => (
              <li key={d} className="flex items-center gap-4 bg-bg-2 px-5 py-5">
                <span className="font-mono text-[11px] text-muted">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-text">{d}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-muted">Scope is agreed per project — not every engagement includes every item.</p>
        </div>
      </section>

      {/* 5–6. Illustration + features */}
      <section className="section-y border-t border-line/60">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SectionHeading eyebrow="Capabilities" title="Features and capabilities" italic="capabilities" size="md" />
              <Reveal variant="mask" delay={120} className="mt-10 hidden rounded-[1.25rem] border border-line bg-[radial-gradient(80%_70%_at_50%_20%,rgba(139,92,246,0.14),transparent)] p-6 lg:block">
                <div aria-hidden className="flex justify-center">
                  <ServicePreview kind={s.preview} className="w-full max-w-[24rem]" />
                </div>
                <p className="mt-4 text-center font-mono text-[10px] text-muted">Concept interface · sample data</p>
              </Reveal>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {s.features.map((f, i) => (
              <Reveal key={f.title} delay={(i % 2) * 70}>
                <Spotlight className="panel h-full p-6">
                  <p className="font-mono text-[11px] text-lavender/80">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-4 font-display text-lg tracking-tight text-text">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-2">{f.body}</p>
                </Spotlight>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Benefits */}
      <section className="section-y border-t border-line/60 bg-bg-2/50">
        <div className="container-x">
          <SectionHeading eyebrow="Business benefits" title="Why it's worth doing" italic="worth doing" className="mb-12" />
          <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {s.benefits.map((b, i) => (
              <Reveal key={b.title} delay={i * 70} className="border-t border-line-strong pt-6">
                <h3 className="font-display text-xl tracking-tight text-text">{b.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-text-2">{b.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* AI and GEO pages get their explainer content */}
      {s.category === "ai" && (
        <section className="section-y border-t border-line/60">
          <div className="container-x">
            <SectionHeading
              eyebrow="Choosing the right tool"
              title={"Chatbot, bot, agent\nor agentic platform?"}
              italic="agentic platform?"
              lede="The terms get used interchangeably. In practice they differ in how much the system decides and does on its own."
              className="mb-12"
            />
            <AIComparison items={aiComparison} current={s.slug} />
          </div>
        </section>
      )}
      {(s.slug === "geo" || s.slug === "seo") && (
        <section className="section-y border-t border-line/60">
          <div className="container-x grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading eyebrow="In plain language" title={geoExplainer.title} size="md" />
              {geoExplainer.paragraphs.map((p, i) => (
                <Reveal as="p" key={i} delay={80 + i * 50} className="mt-5 leading-relaxed text-text-2">
                  {p}
                </Reveal>
              ))}
            </div>
            <Reveal delay={120} className="lg:col-span-7">
              <div className="overflow-x-auto rounded-2xl border border-line">
                <table className="w-full min-w-[34rem] text-left text-sm">
                  <caption className="sr-only">SEO compared with GEO</caption>
                  <thead className="bg-white/[0.03] font-mono text-[11px] uppercase tracking-wider text-muted">
                    <tr>
                      <th scope="col" className="px-5 py-3 font-normal"> </th>
                      <th scope="col" className="px-5 py-3 font-normal">SEO</th>
                      <th scope="col" className="px-5 py-3 font-normal text-lavender">GEO</th>
                    </tr>
                  </thead>
                  <tbody>
                    {geoExplainer.seoVsGeo.map((r) => (
                      <tr key={r.aspect} className="border-t border-line align-top">
                        <th scope="row" className="px-5 py-4 font-medium text-text">
                          {r.aspect}
                        </th>
                        <td className="px-5 py-4 text-text-2">{r.seo}</td>
                        <td className="px-5 py-4 text-text-2">{r.geo}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* 8. Use cases */}
      <section className="section-y border-t border-line/60">
        <div className="container-x">
          <SectionHeading eyebrow="Use cases" title="Where this fits" italic="fits" className="mb-12" />
          <div className="grid gap-4 md:grid-cols-2">
            {s.useCases.map((u, i) => (
              <Reveal key={u.title} delay={(i % 2) * 70}>
                <article className="panel h-full p-7">
                  <p className="eyebrow">Scenario {String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-4 font-display text-2xl tracking-tight text-text">{u.title}</h3>
                  <p className="mt-3 leading-relaxed text-text-2">{u.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9–10. Stack + process */}
      <section className="section-y border-t border-line/60 bg-bg-2/50">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Technology" title="Typical stack" italic="stack" size="md" />
            <ul className="mt-8 flex flex-wrap gap-2">
              {s.stack.map((t) => (
                <li key={t} className="rounded-full border border-line px-3.5 py-1.5 font-mono text-xs text-text-2">
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-muted">Chosen per project, based on your team and existing systems.</p>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <SectionHeading eyebrow="Process" title="How the project runs" italic="runs" size="md" />
            <ol className="mt-8 border-t border-line">
              {s.process.map((p, i) => (
                <Reveal as="li" key={p.title} delay={i * 40} className="grid gap-2 border-b border-line py-5 sm:grid-cols-[3rem_12rem_1fr] sm:gap-4">
                  <span className="font-mono text-xs text-lavender/80">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-display text-text">{p.title}</span>
                  <span className="text-sm leading-relaxed text-text-2">{p.body}</span>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 11. Related projects */}
      {projects.length > 0 && (
        <section className="section-y border-t border-line/60">
          <div className="container-x">
            <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <SectionHeading eyebrow="Related work" title="Projects in this area" italic="this area" size="md" />
              <TextLink href="/work">All projects</TextLink>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {projects.map((p) => (
                <Link key={p.slug} href={`/work/${p.slug}`} className="group block">
                  <ProjectVisual project={p} sizes="(min-width: 768px) 30vw, 90vw" className="aspect-[16/10] rounded-2xl border border-line transition-transform duration-500 group-hover:-translate-y-1" />
                  <p className="mt-4 font-mono text-[11px] text-muted">{p.classification}</p>
                  <p className="mt-1 font-display text-xl tracking-tight text-text group-hover:text-lavender">{p.name}</p>
                  <p className="mt-1 text-sm text-text-2">{p.tagline}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 12. FAQs */}
      <section className="section-y border-t border-line/60">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="FAQ" title={`${s.short}: common questions`} size="md" />
          </div>
          <div className="lg:col-span-8">
            <FAQAccordion faqs={s.faqs} />
          </div>
        </div>
      </section>

      {/* 13. Related services */}
      <section className="section-y border-t border-line/60 bg-bg-2/50">
        <div className="container-x">
          <SectionHeading eyebrow="Related services" title="Often paired with" italic="paired with" size="md" className="mb-10" />
          <div className="grid gap-4 md:grid-cols-3">
            {related.map((r) => (
              <Link key={r.slug} href={`/services/${r.slug}`} className="panel group flex flex-col p-6 transition-colors hover:border-line-strong">
                <span className="font-mono text-[11px] text-muted">
                  {r.number} · {categoryById[r.category].name}
                </span>
                <span className="mt-3 flex items-center justify-between font-display text-xl tracking-tight text-text">
                  {r.name}
                  <ArrowUpRight aria-hidden className="size-4 text-text-2 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
                <span className="mt-2 text-sm leading-relaxed text-text-2">{r.summary}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 14. CTA with service preselected */}
      <FinalCTA
        title={`Thinking about\n${s.short}?`}
        italic={`${s.short}?`}
        text={`Tell us about it — the enquiry form will open with ${s.name} already selected.`}
        primaryHref={`/contact?service=${s.slug}`}
      />
    </>
  );
}
