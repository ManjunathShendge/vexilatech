import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { industries } from "@/content/industries";
import { SectionHeading } from "@/components/ui/Heading";
import { pageMeta } from "@/lib/utils";
import { PageHero } from "@/components/layout/PageHero";
import { Industries } from "@/components/home/Industries";
import { FinalCTA } from "@/components/home/FinalCTA";
import { IndustryCloud } from "@/components/heroes/IndustryCloud";

export const metadata = pageMeta({
  title: "Industries We Build Software For",
  description:
    "Software, AI and growth solutions shaped for real estate, healthcare, e-commerce, education, travel, logistics, professional services, fitness, retail and SaaS.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Industries", href: "/industries" }]}
        eyebrow="Industries"
        title={"Every sector runs\non different rules."}
        italic="on different rules."
        lede={`Here are the ${industries.length} industries we build for, the problems we keep seeing in them, and the software that usually fixes them. They're the sectors we serve and target; we don't claim past clients in all of them.`}
        aside={<IndustryCloud names={industries.map((i) => i.name)} />}
      />
      <Industries heading={false} />
      <section className="section-y border-t border-line/60 bg-bg-2/50" aria-labelledby="industry-guides">
        <div className="container-x">
          <SectionHeading id="industry-guides" eyebrow="Industry guides" title="Workflows, questions and related work" italic="related work" size="md" className="mb-10" />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((ind) => (
              <li key={ind.slug}>
                <Link href={`/industries/${ind.slug}`} className="panel group flex h-full flex-col p-6 transition-colors hover:border-line-strong">
                  <span className="flex items-center justify-between font-display text-xl tracking-tight text-text">
                    {ind.name}
                    <ArrowUpRight aria-hidden className="size-4 text-text-2 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                  <span className="mt-2 text-sm leading-relaxed text-text-2">{ind.firstProject.project}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <FinalCTA title={"Don't see your\nindustry?"} italic="industry?" text="The problems are often more alike than they look. Tell us how your business runs and we'll take it from there." />
    </>
  );
}
