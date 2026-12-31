import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/config/site";
import { projects } from "@/content/projects";
import { pageMeta } from "@/lib/utils";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { Spotlight } from "@/components/ui/Spotlight";
import { LogoMark } from "@/components/ui/Logo";
import { ProjectVisual } from "@/components/work/ProjectVisual";
import { MigrationDiagram } from "@/components/home/MigrationDiagram";
import { FinalCTA } from "@/components/home/FinalCTA";
import { TerminalToUI } from "@/components/heroes/TerminalToUI";

export const metadata = pageMeta({
  title: "About — A Founder-Led Software & AI Company",
  description: `${site.name} is a founder-led software development and AI company in Bengaluru, started by full-stack engineer ${site.founder.name}. How we think, build and work.`,
  path: "/about",
});

const beliefs = [
  { t: "Software is for people", b: "It stops being a subject and becomes a thing that happens to real people the moment a form saves a row someone depends on." },
  { t: "The data model is the product", b: "Shape the tables well and features arrive easily. Shape them badly and every feature fights the last one." },
  { t: "Plain explanations", b: "If we can't explain a technical decision to you in a sentence, we haven't understood it well enough yet." },
];

const values = [
  ["Honesty", "Accurate labels on our work, realistic estimates and no invented numbers."],
  ["Craft", "Accessibility, performance and the details nobody notices until they're wrong."],
  ["Ownership", "We treat your product as if we'll be the ones maintaining it — because often we are."],
  ["Clarity", "Written scopes, visible progress and decisions you can follow."],
];

const capabilities = [
  { group: "Frontend", items: ["React", "Next.js", "TypeScript", "Redux", "React Query", "Tailwind CSS"] },
  { group: "Backend & data", items: ["Node.js", "Python", "REST APIs", "Supabase", "PostgreSQL", "Firebase", "MongoDB"] },
  { group: "AI", items: ["OpenAI API", "Google Gemini", "Retrieval (RAG)", "Tool calling", "Workflow automation"] },
  { group: "Systems & tools", items: ["Git", "Docker", "CI/CD", "Postman", "API testing", "AWS (basics)"] },
];

export default function AboutPage() {
  const selected = projects.filter((p) => ["orelp", "tripnexus", "syniaa"].includes(p.slug));
  return (
    <>
      <PageHero
        crumbs={[{ name: "About", href: "/about" }]}
        eyebrow="About us"
        title={"A small studio\nwith an engineer's habits."}
        italic="an engineer's habits."
        lede={`${site.name} is a founder-led technology company in ${site.location.city}. We design and build websites, business software, SaaS products and AI systems for businesses that want software done properly — and explained plainly.`}
        aside={<TerminalToUI />}
        asideClassName="lg:pr-6"
      />

      <section className="section-y border-t border-line/60">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="What we believe" title="Three ideas we build on" italic="build on" size="md" />
          </div>
          <div className="flex flex-col gap-10 lg:col-span-7">
            {beliefs.map((b, i) => (
              <Reveal key={b.t} delay={i * 80} className="grid gap-3 border-t border-line pt-6 sm:grid-cols-[3rem_1fr]">
                <span className="font-mono text-xs text-lavender/80">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-display text-2xl tracking-tight text-text">{b.t}</h3>
                  <p className="mt-2 leading-relaxed text-text-2">{b.b}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y border-t border-line/60 bg-bg-2/50">
        <div className="container-x grid gap-4 md:grid-cols-2">
          <Reveal>
            <div className="panel h-full p-8 sm:p-10">
              <p className="eyebrow">Mission</p>
              <p className="mt-5 font-display text-2xl leading-snug tracking-tight text-text sm:text-3xl">
                Build software that makes everyday work <span className="serif-i text-lavender">noticeably easier</span> for the people who use it.
              </p>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div className="panel h-full p-8 sm:p-10">
              <p className="eyebrow">Vision</p>
              <p className="mt-5 font-display text-2xl leading-snug tracking-tight text-text sm:text-3xl">
                A studio that businesses anywhere can trust with the systems they <span className="serif-i text-lavender">run on.</span>
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-y border-t border-line/60" aria-labelledby="founder-title">
        <div className="container-x grid gap-14 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-5">
            <Spotlight className="panel relative flex aspect-[4/5] flex-col justify-between overflow-hidden p-8 max-sm:aspect-[5/8] max-sm:p-6">
              <Image
                src="/brand/founder.jpg"
                alt={`${site.founder.name}, founder of ${site.name}`}
                fill
                sizes="(min-width: 1024px) 40vw, 92vw"
                className="object-cover object-[50%_25%]"
              />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-bg via-bg/70 via-35% to-transparent to-65%" />
              <div aria-hidden className="absolute inset-0 bg-[radial-gradient(70%_50%_at_50%_100%,rgba(139,92,246,0.25),transparent)]" />
              <LogoMark className="relative size-12 drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]" />
              <div className="relative">
                <p className="font-display text-4xl tracking-tight text-text max-sm:text-[1.75rem]">{site.founder.name}</p>
                <p className="mt-2 text-text-2">{site.founder.role}</p>
                <p className="mt-6 font-mono text-[11px] text-muted">
                  {site.location.city} · English, Hindi, Marathi, Konkani, Kannada
                </p>
              </div>
            </Spotlight>
          </Reveal>
          <div className="lg:col-span-6 lg:col-start-7">
            <SectionHeading id="founder-title" eyebrow="Founder" title="Hello — I'm Manjunath." italic="I'm Manjunath." size="md" />
            <div className="mt-6 flex flex-col gap-5 text-lg leading-relaxed text-text-2">
              <Reveal as="p" delay={80}>
                I&rsquo;m a full-stack engineer who builds production web platforms — React and Next.js on the surface, APIs, schemas and data
                pipelines underneath. I started where most people start: a browser, a text editor and something that would not centre. What kept
                me there was the moment a form I wrote saved a row I could go and look at.
              </Reveal>
              <Reveal as="p" delay={140}>
                Since then the questions have moved underneath the surface. How should this table be shaped so it survives the feature nobody has
                asked for yet? What happens to this request when the network is slow and the user taps twice? That&rsquo;s the thinking every{" "}
                {site.name} project gets.
              </Reveal>
              <Reveal as="p" delay={200}>
                My background: a Bachelor of Computer Applications, internships in web development and digital marketing, a stint in market
                research that showed me why products get built at all, and professional work building React features against real APIs and real
                deadlines.
              </Reveal>
            </div>
            <a
              href={site.founder.portfolio}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex min-h-11 items-center gap-1.5 text-sm text-text hover:text-lavender"
            >
              Read the long version on my portfolio <ArrowUpRight aria-hidden className="size-4" />
            </a>
          </div>
        </div>
      </section>

      <section className="section-y border-t border-line/60 bg-bg-2/50">
        <div className="container-x">
          <SectionHeading
            eyebrow="Engineering philosophy"
            title={"Every row arrives.\nEvery login still works."}
            italic="Every login still works."
            lede="Our clearest example is Orelp: a ~350,000-row WordPress/WPL database moved into Supabase through a re-runnable Python pipeline, with users carried into Supabase Auth. That's the standard — boring, careful, complete."
            className="mb-12"
          />
          <div className="panel p-6 sm:p-10">
            <MigrationDiagram />
          </div>
        </div>
      </section>

      <section className="section-y border-t border-line/60">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Technical capabilities" title="What we build with" italic="build with" size="md" />
            <Reveal as="p" delay={100} className="mt-6 text-text-2">
              We pick tools for the job and the team that will maintain it — not for novelty.
            </Reveal>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {capabilities.map((c, i) => (
              <Reveal key={c.group} delay={i * 60} className="panel p-6">
                <p className="eyebrow">{c.group}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {c.items.map((t) => (
                    <li key={t} className="rounded-full border border-line px-3 py-1 text-sm text-text-2">
                      {t}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y border-t border-line/60 bg-bg-2/50">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Development approach" title="How working with us feels" italic="feels" size="md" />
            <ul className="mt-8 flex flex-col gap-3 text-text-2">
              {[
                "You talk directly to the person building your product.",
                "A written scope before any code, and a staging link soon after.",
                "Small, reviewed changes you can see every week.",
                "Support after launch, not a handover and goodbye.",
              ].map((x) => (
                <li key={x} className="border-l border-lavender/50 pl-4">
                  {x}
                </li>
              ))}
            </ul>
            <Link href="/#process-title" className="mt-6 inline-flex min-h-11 items-center gap-1 text-sm text-text hover:text-lavender">
              See the full process <ArrowUpRight aria-hidden className="size-4" />
            </Link>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="eyebrow mb-5">Core values</p>
            <dl className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
              {values.map(([k, v]) => (
                <div key={k} className="bg-bg-2 p-6">
                  <dt className="font-display text-xl tracking-tight text-text">{k}</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-text-2">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="section-y border-t border-line/60">
        <div className="container-x">
          <SectionHeading eyebrow="Selected work" title="A few things we've shipped" italic="shipped" size="md" className="mb-10" />
          <div className="grid gap-6 md:grid-cols-3">
            {selected.map((p) => (
              <Link key={p.slug} href={`/work/${p.slug}`} className="group block">
                <ProjectVisual project={p} sizes="(min-width: 768px) 30vw, 95vw" className="aspect-[4/3] rounded-2xl border border-line" />
                <p className="mt-4 font-mono text-[11px] text-muted">{p.classification}</p>
                <p className="mt-1 font-display text-xl tracking-tight text-text group-hover:text-lavender">{p.name}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
