import Link from "next/link";
import { categories } from "@/content/categories";
import { servicesByCategory } from "@/content/services";
import type { CategoryId } from "@/content/types";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { Spotlight } from "@/components/ui/Spotlight";
import { TextLink } from "@/components/ui/Button";
import { ResponsiveBrowser } from "@/components/previews/ServicePreview";
import { AgentWorkflow, CrmDashboard } from "@/components/previews/Interfaces";
import { GrowthGraphs } from "./GrowthGraphs";

const layout: Record<CategoryId, { cell: string; visual: React.ReactNode; dir: string }> = {
  web: {
    cell: "lg:col-span-7",
    dir: "lg:grid-cols-[1fr_1.15fr]",
    visual: (
      <div className="h-[17rem] w-full">
        <ResponsiveBrowser />
      </div>
    ),
  },
  software: {
    cell: "lg:col-span-5",
    dir: "",
    visual: <CrmDashboard className="w-full max-w-[26rem]" />,
  },
  ai: {
    cell: "lg:col-span-5",
    dir: "",
    visual: <AgentWorkflow className="w-full max-w-[24rem]" />,
  },
  growth: {
    cell: "lg:col-span-7",
    dir: "lg:grid-cols-[1fr_1.15fr]",
    visual: <GrowthGraphs />,
  },
};

export function ServicesBento() {
  return (
    <section className="section-y relative" aria-labelledby="expertise-title">
      <div className="container-x">
        <div className="mb-14 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <SectionHeading id="expertise-title" eyebrow="Our Expertise" title={"Everything you need to\nbuild, automate and grow."} italic="automate and grow." />
          </div>
          <Reveal as="p" delay={150} className="text-text-2 lg:col-span-4 lg:pb-3">
            Fourteen services in four practices. Most projects draw on two or three — a web app with an AI assistant inside it, or a new
            site with the SEO done properly from day one.
          </Reveal>
        </div>

        <div className="grid gap-4 lg:grid-cols-12">
          {categories.map((c, i) => {
            const l = layout[c.id];
            const items = servicesByCategory(c.id);
            return (
              <Reveal key={c.id} delay={i * 80} className={l.cell}>
                <Spotlight
                  as="article"
                  className={cn("panel group grid h-full gap-8 overflow-hidden p-6 sm:p-8", l.dir)}
                  aria-labelledby={`cat-${c.id}`}
                >
                  <div className="flex flex-col">
                    <p className="font-mono text-xs text-lavender/80">{c.number}</p>
                    <h3 id={`cat-${c.id}`} className="mt-3 font-display text-2xl tracking-tight text-text sm:text-[1.75rem]">
                      {c.name}
                    </h3>
                    <p className="mt-3 text-[0.95rem] leading-relaxed text-text-2">{c.description}</p>
                    <ul className="mt-6 flex flex-wrap gap-1.5">
                      {items.map((s) => (
                        <li key={s.slug}>
                          <Link
                            href={`/services/${s.slug}`}
                            className="inline-flex min-h-9 items-center rounded-full border border-line px-3 text-[0.8rem] text-text-2 transition-colors hover:border-lavender/40 hover:text-text"
                          >
                            {s.short}
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <TextLink href={`/services#${c.id}`} className="mt-auto pt-6">
                      Explore Services
                    </TextLink>
                  </div>
                  <div aria-hidden className="relative flex items-center justify-center [mask-image:linear-gradient(180deg,#000_70%,transparent)]">
                    {l.visual}
                  </div>
                </Spotlight>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
