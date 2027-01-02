import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import { getProject, projects } from "@/content/projects";
import { getService } from "@/content/services";
import { clipAtWord, cn, pageMeta } from "@/lib/utils";
import { PageHero } from "@/components/layout/PageHero";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectVisual } from "@/components/work/ProjectVisual";
import { MigrationDiagram } from "@/components/home/MigrationDiagram";
import { FinalCTA } from "@/components/home/FinalCTA";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  const kind = p.classification === "Client work" ? "Case Study" : p.classification;
  return pageMeta({ title: `${p.name}: ${p.industry} ${kind}`, description: clipAtWord(p.summary, 160), path: `/work/${p.slug}` });
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const cs = p.caseStudy;
  const idx = projects.indexOf(p);
  const related = [projects[(idx + 1) % projects.length], projects[(idx + 2) % projects.length]];
  const services = p.services.map(getService).filter((x) => x !== undefined);

  const facts = [
    ["Industry", p.industry],
    ["Classification", p.liveNote ? `${p.classification} · ${p.liveNote}` : p.classification],
    ...(p.clientLocation ? [["Client location", p.clientLocation]] : []),
    ...(p.stack.length ? [["Stack", p.stack.join(", ")]] : []),
  ];

  return (
    <>
      <PageHero
        crumbs={[
          { name: "Our Work", href: "/work" },
          { name: p.name, href: `/work/${p.slug}` },
        ]}
        eyebrow={`${p.number} · ${p.classification}`}
        title={p.name}
        lede={p.summary}
        aside={
          <div className="w-[min(36rem,92vw)] [perspective:1600px]">
            <div className="animate-float [transform:rotateY(-9deg)_rotateX(3deg)]">
              <ProjectVisual
                project={p}
                sizes="(min-width: 1024px) 36rem, 92vw"
                priority
                className="aspect-[16/10] rounded-2xl border border-lavender/25 shadow-[0_50px_100px_-30px_rgba(0,0,0,0.95),0_0_60px_-20px_rgba(139,92,246,0.5)]"
              />
            </div>
            {p.images[0] && <p className="mt-4 text-center font-mono text-[11px] text-muted">{p.images[0].caption}</p>}
          </div>
        }
      >
        <div className="flex flex-wrap gap-3">
          {p.live && (
            <Button href={p.live.href} external arrow="diagonal" variant="secondary">
              {p.live.label}
            </Button>
          )}
          {p.repo && (
            <Button href={p.repo.href} external arrow="diagonal" variant="secondary">
              {p.repo.label}
            </Button>
          )}
        </div>
      </PageHero>

      <section className="pb-16 pt-2">
        <div className="container-x">
          <dl className={cn("grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2", facts.length > 3 ? "lg:grid-cols-4" : "lg:grid-cols-3")}>
            {facts.map(([k, v]) => (
              <div key={k} className="bg-bg px-5 py-4">
                <dt className="eyebrow">{k}</dt>
                <dd className="mt-1.5 text-text">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {cs ? (
        <>
          <section className="section-y border-t border-line/60">
            <div className="container-x grid gap-14 lg:grid-cols-2">
              <div>
                <SectionHeading eyebrow="The challenge" title="What had to be solved" size="md" />
                <Reveal as="p" delay={100} className="mt-6 text-lg leading-relaxed text-text-2">
                  {cs.challenge}
                </Reveal>
              </div>
              <div>
                <SectionHeading eyebrow="The solution" title="How it was built" size="md" />
                <Reveal as="p" delay={100} className="mt-6 text-lg leading-relaxed text-text-2">
                  {cs.solution}
                </Reveal>
              </div>
            </div>
          </section>

          <section className="section-y border-t border-line/60 bg-bg-2/50">
            <div className="container-x">
              <SectionHeading eyebrow="Technical architecture" title="From source to screen" italic="to screen" className="mb-12" />
              {p.slug === "orelp" ? (
                <div className="panel p-6 sm:p-10">
                  <MigrationDiagram />
                </div>
              ) : (
                <ol className="grid gap-3 md:grid-cols-4">
                  {cs.architecture.map((a, i) => (
                    <Reveal as="li" key={a.label} delay={i * 70} className="panel p-6">
                      <span className="font-mono text-[11px] text-lavender/80">{String(i + 1).padStart(2, "0")}</span>
                      <p className="mt-4 font-display text-lg text-text">{a.label}</p>
                      <p className="mt-1 text-sm text-text-2">{a.detail}</p>
                    </Reveal>
                  ))}
                </ol>
              )}
              {p.slug === "orelp" && (
                <dl className="mt-6 grid gap-3 md:grid-cols-5">
                  {cs.architecture.map((a) => (
                    <div key={a.label} className="rounded-xl border border-line px-4 py-3">
                      <dt className="text-sm text-text">{a.label}</dt>
                      <dd className="mt-1 text-xs text-text-2">{a.detail}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          </section>

          <section className="section-y border-t border-line/60">
            <div className="container-x grid gap-14 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <SectionHeading eyebrow="Design approach" title="Shaping the experience" italic="experience" size="md" />
                <Reveal as="p" delay={100} className="mt-6 leading-relaxed text-text-2">
                  {cs.design}
                </Reveal>
              </div>
              <div className="lg:col-span-6 lg:col-start-7">
                <p className="eyebrow mb-5">{cs.featureGroups ? "At a glance" : "Features developed"}</p>
                <ul className="grid gap-2 sm:grid-cols-2">
                  {cs.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 rounded-xl border border-line px-4 py-3 text-sm text-text">
                      <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-lavender" /> {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {cs.featureGroups && (
            <section className="section-y border-t border-line/60 bg-bg-2/50">
              <div className="container-x">
                <SectionHeading eyebrow="Everything we built" title="Full feature inventory" italic="inventory" className="mb-12" />
                <div className="grid gap-4 lg:grid-cols-2">
                  {cs.featureGroups.map((g, gi) => (
                    <Reveal key={g.title} delay={(gi % 2) * 70}>
                      <div className="panel h-full p-6 sm:p-8">
                        <h3 className="flex items-center gap-3 font-display text-xl tracking-tight text-text">
                          <span className="font-mono text-[11px] text-lavender/80">{String(gi + 1).padStart(2, "0")}</span>
                          {g.title}
                        </h3>
                        <ul className="mt-5 flex flex-col gap-2.5">
                          {g.items.map((it) => (
                            <li key={it} className="flex items-start gap-2.5 text-sm leading-relaxed text-text-2">
                              <Check aria-hidden className="mt-1 size-3.5 shrink-0 text-lavender" />
                              {it}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            </section>
          )}

          {p.images.length > 1 && (
            <section className="section-y border-t border-line/60 bg-bg-2/50">
              <div className="container-x">
                <SectionHeading eyebrow="Screenshots" title="Inside the product" italic="the product" className="mb-12" />
                <div className="grid gap-6 md:grid-cols-2">
                  {p.images.slice(1).map((img, i) => (
                    <figure key={img.src}>
                      <Reveal variant="mask" delay={i * 100}>
                        <ProjectVisual project={p} index={i + 1} sizes="(min-width: 768px) 45vw, 95vw" className="aspect-[16/10] rounded-2xl border border-line" />
                      </Reveal>
                      <figcaption className="mt-3 font-mono text-[11px] text-muted">{img.caption}</figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </section>
          )}

          <section className="section-y border-t border-line/60">
            <div className="container-x grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <SectionHeading eyebrow="Verified outcomes" title="What it achieved" italic="achieved" size="md" />
              </div>
              <ul className="flex flex-col gap-4 lg:col-span-8">
                {cs.outcomes.map((o, i) => (
                  <Reveal as="li" key={o} delay={i * 80} className="border-l border-lavender/60 pl-6 font-display text-xl leading-snug tracking-tight text-text sm:text-2xl">
                    {o}
                  </Reveal>
                ))}
              </ul>
            </div>
          </section>
        </>
      ) : (
        <section className="section-y border-t border-line/60">
          <div className="container-x grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading eyebrow="Overview" title="What was built" italic="built" size="md" />
              <p className="mt-6 text-sm text-muted">
                A short project summary. Detailed case studies are published for projects with enough verified detail to share.
              </p>
            </div>
            <ul className="grid gap-2 lg:col-span-7">
              {p.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3 rounded-xl border border-line px-5 py-4 text-text">
                  <Check aria-hidden className="mt-1 size-4 shrink-0 text-lavender" /> {h}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {services.length > 0 && (
        <section className="border-t border-line/60 py-14">
          <div className="container-x flex flex-wrap items-center gap-3">
            <span className="eyebrow mr-2">Related services</span>
            {services.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`} className="inline-flex min-h-10 items-center rounded-full border border-line px-4 text-sm text-text-2 hover:border-lavender/40 hover:text-text">
                {s.name}
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="section-y border-t border-line/60 bg-bg-2/50">
        <div className="container-x">
          <SectionHeading eyebrow="More work" title="Related projects" size="md" className="mb-10" />
          <div className="grid gap-6 md:grid-cols-2">
            {related.map((r) => (
              <Link key={r.slug} href={`/work/${r.slug}`} className="group block">
                <ProjectVisual project={r} sizes="(min-width: 768px) 45vw, 95vw" className="aspect-[16/9] rounded-2xl border border-line" />
                <div className="mt-4 flex items-center justify-between">
                  <div>
                    <p className="font-mono text-[11px] text-muted">{r.classification}</p>
                    <p className="font-display text-xl tracking-tight text-text group-hover:text-lavender">{r.name}</p>
                  </div>
                  <ArrowUpRight aria-hidden className="size-5 text-text-2" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA
        title={"Start a similar\nproject."}
        italic="project."
        text="Tell us what you're planning and we'll come back with how we'd approach it."
        primaryHref={`/contact${p.services[0] ? `?service=${p.services[0]}` : ""}`}
      />
    </>
  );
}
