import { industries } from "@/content/industries";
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
      <FinalCTA title={"Don't see your\nindustry?"} italic="industry?" text="The problems are often more alike than they look. Tell us how your business runs and we'll take it from there." />
    </>
  );
}
