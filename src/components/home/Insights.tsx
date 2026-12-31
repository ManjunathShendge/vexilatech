import { posts } from "@/content/posts";
import { SectionHeading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { TextLink } from "@/components/ui/Button";
import { PostCard } from "@/components/blog/PostCard";

export function Insights() {
  const featured = [...posts].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  return (
    <section className="section-y border-t border-line/60" aria-labelledby="insights-title">
      <div className="container-x">
        <div className="mb-14 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading id="insights-title" eyebrow="Insights" title={"Ideas, insights\nand engineering."} italic="and engineering." />
          <TextLink href="/insights">View All Insights</TextLink>
        </div>
        <div className="grid gap-10 md:grid-cols-3 md:gap-6">
          {featured.map((p, i) => (
            <Reveal key={p.slug} delay={i * 80}>
              <PostCard post={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
