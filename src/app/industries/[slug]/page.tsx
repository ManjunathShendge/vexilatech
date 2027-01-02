import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Minus } from "lucide-react";
import { getIndustry, industries } from "@/content/industries";
import { getService } from "@/content/services";
import { categoryById } from "@/content/categories";
import { getProject } from "@/content/projects";
import { JsonLd, serviceSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/utils";
import { PageHero } from "@/components/layout/PageHero";
import { Button, TextLink } from "@/components/ui/Button";
import { BookCallLink } from "@/components/ui/BookCall";
import { SectionHeading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { ServicePreview } from "@/components/previews/ServicePreview";
import { ProjectVisual } from "@/components/work/ProjectVisual";
import { FinalCTA } from "@/components/home/FinalCTA";
import { previewFor } from "@/components/home/Industries";

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: PageProps<"/industries/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const ind = getIndustry(slug);
  if (!ind) return {};
  return pageMeta({ title: ind.seo.title, description: ind.seo.description, path: `/industries/${ind.slug}` });
}

export default async function IndustryPage({ params }: PageProps<"/industries/[slug]">) {
  const { slug } = await params;
  const ind = getIndustry(slug);
  if (!ind) notFound();
  const services = ind.services.map(getService).filter((s) => s !== undefined);
  const projects = ind.projects.map(getProject).filter((p) => p !== undefined);
  const href = `/industries/${ind.slug}`;

  return (
    <>
      <JsonLd data={serviceSchema({ name: `Software development for ${ind.name}`, description: ind.seo.description, href, category: "Software development" })} />

      <PageHero
        crumbs={[
          { name: "Industries", href: "/industries" },
          { name: ind.name, href },
        ]}
        eyebrow={`Industries · ${ind.name}`}
        title={ind.seo.title}
        lede={ind.intro}
        aside={
          <div aria-hidden className="flex w-full justify-center [perspective:1400px] lg:justify-end">
            <div className="animate-float w-full max-w-[31rem] [transform:rotateY(-8deg)_rotateX(2deg)]">
              <ServicePreview kind={previewFor[ind.slug] ?? "webapp"} className="w-full" />
            </div>
          </div>
        }
      >
        <div className="flex flex-col gap-3 xs:flex-row">
          <Button href={`/contact?service=${ind.services[0]}`} arrow="diagonal" size="lg">
            Discuss your project
          </Button>
          <Button href="#workflow" variant="secondary" size="lg">
            See an example workflow
          </Button>
        </div>
        <BookCallLink className="mt-3" />
      </PageHero>

      {/* Problems and solutions */}
      <section className="section-y border-t border-line/60">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Common challenges" title="What we usually see" italic="usually see" size="md" />
            <ul className="mt-8 flex flex-col gap-2">
              {ind.problems.map((p) => (
                <li key={p} className="flex items-start gap-3 rounded-xl border border-line bg-white/[0.015] px-4 py-3 text-sm text-text-2">
                  <Minus aria-hidden className="mt-0.5 size-4 shrink-0 text-rose-300/80" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <SectionHeading eyebrow="What we build" title="Where software helps" italic="helps" size="md" />
            <ul className="mt-8 flex flex-col gap-4">
              {ind.solutions.map((s) => (
                <li key={s} className="border-l border-lavender/50 pl-4 text-lg leading-relaxed text-text">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* First project + example workflow */}
      <section id="workflow" className="section-y scroll-mt-24 border-t border-line/60 bg-bg-2/50">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="A sensible first project" title={ind.firstProject.project} size="md" />
            <Reveal className="panel mt-8 p-6">
              <p className="eyebrow">The question that decides it</p>
              <p className="mt-3 font-display text-xl leading-snug tracking-tight text-text">&ldquo;{ind.firstProject.question}&rdquo;</p>
            </Reveal>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="eyebrow mb-5">Example workflow</p>
            <h3 className="font-display text-2xl tracking-tight text-text">{ind.workflow.title}</h3>
            <ol className="mt-6 border-t border-line">
              {ind.workflow.steps.map((step, i) => (
                <li key={step} className="grid grid-cols-[3rem_1fr] gap-2 border-b border-line py-4">
                  <span className="font-mono text-xs text-lavender/80">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-text-2">{step}</span>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-xs text-muted">Illustrative workflow. The real one is agreed in discovery.</p>
          </div>
        </div>
      </section>

      {/* Discovery + measures */}
      <section className="section-y border-t border-line/60">
        <div className="container-x grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Discovery" title="Questions we ask first" italic="ask first" size="md" />
            <ul className="mt-8 flex flex-col gap-3">
              {ind.discovery.map((q) => (
                <li key={q} className="rounded-xl border border-line px-5 py-4 text-text-2">
                  {q}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading eyebrow="Measuring it" title="What to track before and after" italic="before and after" size="md" />
            <ul className="mt-8 flex flex-col gap-3">
              {ind.measures.map((m) => (
                <li key={m} className="rounded-xl border border-line px-5 py-4 text-text">
                  {m}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-text-2">
              Agree a baseline before launch, then check the same measure after an agreed period. Curious what slow follow-up costs?{" "}
              <Link href="/tools/missed-lead-revenue-calculator" className="text-lavender underline-offset-4 hover:underline">
                Estimate it with the missed lead calculator
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section-y border-t border-line/60 bg-bg-2/50">
        <div className="container-x">
          <SectionHeading eyebrow="Related services" title={`Services for ${ind.name.toLowerCase()}`} size="md" className="mb-10" />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`} className="panel group flex flex-col p-6 transition-colors hover:border-line-strong">
                <span className="font-mono text-[11px] text-muted">
                  {s.number} · {categoryById[s.category].name}
                </span>
                <span className="mt-3 flex items-center justify-between font-display text-xl tracking-tight text-text">
                  {s.name}
                  <ArrowUpRight aria-hidden className="size-4 text-text-2 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
                <span className="mt-2 text-sm leading-relaxed text-text-2">{s.summary}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Related work, with its classification always visible */}
      {projects.length > 0 && (
        <section className="section-y border-t border-line/60">
          <div className="container-x">
            <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <SectionHeading eyebrow="Related work" title="Relevant projects" italic="projects" size="md" />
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

      <section className="section-y border-t border-line/60">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="FAQ" title={`${ind.name}: common questions`} size="md" />
          </div>
          <div className="lg:col-span-8">
            <FAQAccordion faqs={ind.faqs} />
          </div>
        </div>
      </section>

      <FinalCTA
        title={"Walk us through\none recent enquiry."}
        italic="one recent enquiry."
        text="Tell us how work moves through your business today. We'll point out where it slows down and what would be worth changing first."
        primaryHref={`/contact?service=${ind.services[0]}`}
      />
    </>
  );
}
