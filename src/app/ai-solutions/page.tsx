import Link from "next/link";
import { ArrowUpRight, Database, Eye, Lock, UserCheck } from "lucide-react";
import { servicesByCategory } from "@/content/services";
import { aiComparison } from "@/content/services-b";
import { pageMeta } from "@/lib/utils";
import { PageHero } from "@/components/layout/PageHero";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { Spotlight } from "@/components/ui/Spotlight";
import { ServicePreview } from "@/components/previews/ServicePreview";
import { AgentWorkflow } from "@/components/previews/Interfaces";
import { AIComparison } from "@/components/service/AIComparison";
import { AISection } from "@/components/home/AISection";
import { FinalCTA } from "@/components/home/FinalCTA";

export const metadata = pageMeta({
  title: "AI & Automation Solutions — Agents, Bots & Chatbots",
  description:
    "AI automation agency building chatbots, AI bots, autonomous AI agents and multi-agent platforms connected to your data, with human approval where it matters.",
  path: "/ai-solutions",
});

const principles = [
  { icon: Database, t: "Grounded in your data", b: "Answers come from your knowledge base, documents and systems — not from guesswork." },
  { icon: UserCheck, t: "Humans stay in charge", b: "Approval steps before anything sensitive: refunds, quotes, record changes, outbound messages." },
  { icon: Eye, t: "Observable", b: "Every step, tool call and decision is logged so you can see what the agent did and why." },
  { icon: Lock, t: "Privacy-conscious", b: "Least-privilege access, data kept in your systems and clear choices about what models can see." },
];

export default function AISolutionsPage() {
  const ai = servicesByCategory("ai");
  return (
    <>
      <PageHero
        crumbs={[{ name: "AI & Automation", href: "/ai-solutions" }]}
        eyebrow="AI & Automation"
        title={"AI that does the work,\nnot just the talking."}
        italic="not just the talking."
        lede="From a website chatbot that answers from your own content to agents that qualify leads, book meetings and update your CRM — built around your processes, with people in control."
        aside={
          <div aria-hidden className="flex w-full justify-center [perspective:1400px] lg:justify-end">
            <div className="animate-float w-full max-w-[31rem] [transform:rotateY(-8deg)_rotateX(2deg)]">
              <AgentWorkflow className="w-full" />
            </div>
          </div>
        }
      >
        <div className="flex flex-col gap-3 xs:flex-row">
          <Button href="/contact?service=ai-agent-development" arrow="diagonal" size="lg">
            Discuss an AI project
          </Button>
          <Button href="#demo" variant="secondary" size="lg">
            Run the demo
          </Button>
        </div>
      </PageHero>

      <section className="section-y border-t border-line/60">
        <div className="container-x">
          <SectionHeading
            eyebrow="Four levels of autonomy"
            title={"Pick the smallest system\nthat solves the problem."}
            italic="solves the problem."
            lede="More autonomy means more to design, test and monitor. We'll recommend the simplest option that does the job, and grow it as your confidence and data do."
            className="mb-12"
          />
          <AIComparison items={aiComparison} />
        </div>
      </section>

      <div id="demo" className="scroll-mt-16">
        <AISection cta={false} />
      </div>

      <section className="section-y border-t border-line/60 bg-bg-2/50">
        <div className="container-x">
          <SectionHeading eyebrow="AI services" title="What we build" italic="build" className="mb-12" />
          <div className="grid gap-4 md:grid-cols-2">
            {ai.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 2) * 70}>
                <Spotlight className="panel group h-full overflow-hidden">
                  <Link href={`/services/${s.slug}`} className="grid h-full gap-6 p-6 sm:p-8 xl:grid-cols-[1fr_15rem]">
                    <div>
                      <p className="font-mono text-[11px] text-muted">{s.number}</p>
                      <h3 className="mt-3 flex items-center gap-2 font-display text-2xl tracking-tight text-text">
                        {s.name}
                        <ArrowUpRight aria-hidden className="size-4 text-text-2 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </h3>
                      <p className="mt-3 leading-relaxed text-text-2">{s.summary}</p>
                    </div>
                    <div aria-hidden className="pointer-events-none hidden xl:block">
                      <ServicePreview kind={s.preview} className="w-full" />
                    </div>
                  </Link>
                </Spotlight>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y border-t border-line/60">
        <div className="container-x">
          <SectionHeading eyebrow="How we build AI" title="Principles we don't skip" italic="don't skip" className="mb-12" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((p, i) => (
              <Reveal key={p.t} delay={i * 70} className="panel p-6">
                <p.icon aria-hidden className="size-5 text-lavender" />
                <h3 className="mt-5 font-display text-lg tracking-tight text-text">{p.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-2">{p.b}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA
        title={"What would you\nautomate first?"}
        italic="automate first?"
        text="Tell us the task that eats the most time. We'll tell you honestly whether AI is the right fix."
        primaryHref="/contact?service=ai-agent-development"
      />
    </>
  );
}
