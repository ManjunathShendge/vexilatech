import { posts } from "@/content/posts";
import { pageMeta } from "@/lib/utils";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { PostCard } from "@/components/blog/PostCard";
import { FinalCTA } from "@/components/home/FinalCTA";
import { ArticleStack } from "@/components/heroes/ArticleStack";

export const metadata = pageMeta({
  title: "Insights — AI, Software Engineering, SEO & GEO",
  description: "Practical writing on AI agents, software engineering, data migrations, SEO and generative engine optimisation — from real project work.",
  path: "/insights",
});

export default function InsightsPage() {
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  const [lead, ...rest] = sorted;
  return (
    <>
      <PageHero
        crumbs={[{ name: "Insights", href: "/insights" }]}
        eyebrow="Insights"
        title={"Ideas, insights\nand engineering."}
        italic="and engineering."
        lede="Building something and explaining it are different skills, and the second one is how the first gets better. This is where we write the explanations down."
        aside={<ArticleStack posts={sorted} />}
      />
      <section className="pb-24 sm:pb-32">
        <div className="container-x">
          <Reveal className="mb-16">
            <PostCard post={lead} large headingLevel="h2" />
          </Reveal>
          <div className="grid gap-12 md:grid-cols-2 md:gap-6">
            {rest.map((p, i) => (
              <Reveal key={p.slug} delay={i * 80}>
                <PostCard post={p} headingLevel="h2" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
