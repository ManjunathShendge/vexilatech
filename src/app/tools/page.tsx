import Link from "next/link";
import { ArrowUpRight, Calculator } from "lucide-react";
import { tools } from "@/content/tools";
import { pageMeta } from "@/lib/utils";
import { PageHero } from "@/components/layout/PageHero";
import { FinalCTA } from "@/components/home/FinalCTA";

export const metadata = pageMeta({
  title: "Free Business Calculators and Tools",
  description:
    "Free, no-sign-up tools for planning software and automation projects. Calculations run in your browser and the figures you enter are not sent to us.",
  path: "/tools",
});

export default function ToolsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Tools", href: "/tools" }]}
        eyebrow="Free tools"
        title={"Work out the numbers\nbefore you build."}
        italic="before you build."
        lede="Simple calculators for the questions that come up before a software or automation project. No sign-up, and the figures you enter stay in your browser."
      />
      <section className="section-y border-t border-line/60">
        <div className="container-x">
          <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {tools.map((t) => (
              <li key={t.slug}>
                <Link href={`/tools/${t.slug}`} className="panel group flex h-full flex-col p-7 transition-colors hover:border-line-strong">
                  <Calculator aria-hidden className="size-5 text-lavender" />
                  <span className="mt-5 font-mono text-[11px] text-muted">{t.category}</span>
                  <span className="mt-2 flex items-center justify-between gap-3 font-display text-2xl tracking-tight text-text">
                    {t.name}
                    <ArrowUpRight aria-hidden className="size-4 shrink-0 text-text-2 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                  <span className="mt-3 text-sm leading-relaxed text-text-2">{t.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
