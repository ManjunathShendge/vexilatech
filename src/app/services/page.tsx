import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { categories } from "@/content/categories";
import { flagshipSlugs, servicesByCategory } from "@/content/services";
import { aiComparison } from "@/content/services-b";
import { pageMeta, cn } from "@/lib/utils";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { Spotlight } from "@/components/ui/Spotlight";
import { Button } from "@/components/ui/Button";
import { ServicePreview } from "@/components/previews/ServicePreview";
import { AIComparison } from "@/components/service/AIComparison";
import { FinalCTA } from "@/components/home/FinalCTA";
import { ServicesOrbit } from "@/components/heroes/ServicesOrbit";

export const metadata = pageMeta({
  title: "Software, AI & Digital Growth Services",
  description:
    "Fourteen services across web development, business software, AI automation and digital marketing — from websites and CRMs to SaaS products, AI agents, SEO and GEO.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Services", href: "/services" }]}
        eyebrow="Services"
        title={"Fourteen services.\nOne engineering standard."}
        italic="One engineering standard."
        lede="Whether it's a landing page or a multi-agent platform, the work gets the same care: clear scope, typed code, honest timelines and support after launch."
        aside={<ServicesOrbit />}
      >
        <nav aria-label="Service categories" className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <a key={c.id} href={`#${c.id}`} className="glass inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm text-text-2 hover:text-text">
              <span className="font-mono text-[11px] text-lavender/80">{c.number}</span> {c.name}
            </a>
          ))}
        </nav>
      </PageHero>

      {categories.map((c, ci) => {
        const items = servicesByCategory(c.id);
        return (
          <section key={c.id} id={c.id} className={cn("section-y scroll-mt-24 border-t border-line/60", ci % 2 === 1 && "bg-bg-2/50")} aria-labelledby={`${c.id}-h`}>
            <div className="container-x">
              <div className="mb-12 grid gap-6 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-7">
                  <p className="font-mono text-xs text-lavender/80">{c.number}</p>
                  <SectionHeading id={`${c.id}-h`} title={c.name} className="mt-3" />
                </div>
                <Reveal as="p" delay={100} className="text-text-2 lg:col-span-5">
                  {c.description}
                </Reveal>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                {items.map((s, i) => {
                  const flagship = flagshipSlugs.includes(s.slug);
                  return (
                    <Reveal key={s.slug} delay={(i % 2) * 70} className={cn(items.length % 2 === 1 && i === 0 && "md:col-span-2")}>
                      <Spotlight className="panel group h-full overflow-hidden">
                        <Link href={`/services/${s.slug}`} className="grid h-full gap-6 p-6 sm:p-8 lg:grid-cols-[1fr_auto]">
                          <div className="flex flex-col">
                            <div className="flex items-center gap-3">
                              <span className="font-mono text-[11px] text-muted">{s.number}</span>
                              {flagship && <span className="rounded-full border border-lavender/30 bg-lavender/10 px-2 py-0.5 font-mono text-[10px] text-lavender">Flagship</span>}
                            </div>
                            <h3 className="mt-4 flex items-center gap-2 font-display text-2xl tracking-tight text-text">
                              {s.name}
                              <ArrowUpRight aria-hidden className="size-4 text-text-2 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                            </h3>
                            <p className="mt-3 leading-relaxed text-text-2">{s.summary}</p>
                            <ul className="mt-6 flex flex-wrap gap-1.5">
                              {s.deliverables.slice(0, 5).map((d) => (
                                <li key={d} className="rounded-full border border-line px-2.5 py-1 text-xs text-muted">
                                  {d}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div aria-hidden className={cn("pointer-events-none hidden w-[16rem] origin-top-right scale-90 opacity-80 transition-opacity group-hover:opacity-100 xl:block", items.length % 2 === 1 && i === 0 && "w-[22rem]")}>
                            <ServicePreview kind={s.preview} className="w-full" />
                          </div>
                        </Link>
                      </Spotlight>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </section>
        );
      })}

      <section className="section-y border-t border-line/60">
        <div className="container-x">
          <SectionHeading
            eyebrow="AI, explained"
            title={"Chatbot, bot, agent\nor agentic platform?"}
            italic="agentic platform?"
            lede="Four kinds of AI system, ordered by how much they do on their own. Most businesses start on the left and move right as trust and data grow."
            className="mb-12"
          />
          <AIComparison items={aiComparison} />
          <div className="mt-10">
            <Button href="/ai-solutions" variant="secondary">
              Explore AI Solutions
            </Button>
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
