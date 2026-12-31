import { Blocks, Bot, Gauge, Globe2, LifeBuoy, MessagesSquare, Scale, ShieldCheck, Target, Wrench } from "lucide-react";
import { SectionHeading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { Spotlight } from "@/components/ui/Spotlight";
import { TextLink } from "@/components/ui/Button";
import { MigrationDiagram } from "./MigrationDiagram";

const benefits = [
  { icon: Target, t: "Business-first development", b: "We start from the process you want to improve, not the framework we want to use." },
  { icon: Wrench, t: "Custom-built solutions", b: "Software shaped to how your team works, instead of bending your team around a template." },
  { icon: Bot, t: "AI integration capabilities", b: "Assistants and agents wired into your own data and tools, with human checkpoints where they matter." },
  { icon: Blocks, t: "Maintainable code", b: "Typed, reviewed and documented, so the next developer — or us in a year — can move quickly." },
  { icon: Scale, t: "Scalable architecture", b: "Data models designed for the features you haven't asked for yet." },
  { icon: MessagesSquare, t: "Transparent communication", b: "A staging link from week one, written updates and honest trade-offs." },
  { icon: Gauge, t: "Performance-focused", b: "Fast first loads, responsive interactions and Core Web Vitals checked before launch." },
  { icon: ShieldCheck, t: "Security-conscious engineering", b: "Row-level security, validated inputs and secrets kept out of the browser." },
  { icon: LifeBuoy, t: "Ongoing support", b: "Maintenance, monitoring and improvements after launch, not a handover and goodbye." },
  { icon: Globe2, t: "Global collaboration", b: "Based in Bengaluru, working asynchronously with clients across time zones." },
];

/** Bento rows of 6-3-3, 3-3-3-3 and 4-4-4 columns. */
const spans = ["sm:col-span-2 lg:col-span-6", ...Array(6).fill("lg:col-span-3"), ...Array(3).fill("lg:col-span-4")];

export function WhyUs() {
  return (
    <section className="section-y relative border-t border-line/60 bg-bg-2/50" aria-labelledby="why-title">
      <div className="container-x">
        <SectionHeading id="why-title"
          eyebrow="Why Vexila"
          title={"Good design gets attention.\nGood engineering earns trust."}
          italic="Good engineering earns trust."
          className="mb-14"
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {/* Featured engineering case */}
          <Reveal className="sm:col-span-2 lg:col-span-12">
            <Spotlight as="article" className="panel overflow-hidden p-6 sm:p-10" aria-labelledby="orelp-mig">
              <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:items-center">
                <div>
                  <p className="eyebrow">Engineering case · Orelp</p>
                  <h3 id="orelp-mig" className="mt-3 font-display text-3xl tracking-tight text-text sm:text-4xl">
                    ~350,000 rows had to move, <span className="serif-i text-lavender">and none of them could break.</span>
                  </h3>
                  <p className="mt-4 leading-relaxed text-text-2">
                    A real estate portal&rsquo;s WordPress/WPL database moved into Supabase through a batched, re-runnable Python pipeline —
                    with existing users lifted into Supabase Auth so agents kept their listings and their login.
                  </p>
                  <TextLink href="/work/orelp" className="mt-4">
                    Read the case study
                  </TextLink>
                </div>
                <MigrationDiagram />
              </div>
            </Spotlight>
          </Reveal>

          {benefits.map((b, i) => (
            <Reveal key={b.t} delay={(i % 4) * 60} className={spans[i]}>
              <Spotlight className="panel h-full p-6">
                <b.icon aria-hidden className="size-5 text-lavender" />
                <h3 className="mt-5 font-display text-lg tracking-tight text-text">{b.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-2">{b.b}</p>
              </Spotlight>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
