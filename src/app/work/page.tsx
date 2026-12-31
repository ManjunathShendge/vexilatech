import { projectFilters, projects } from "@/content/projects";
import { pageMeta } from "@/lib/utils";
import { PageHero } from "@/components/layout/PageHero";
import { ProjectVisual } from "@/components/work/ProjectVisual";
import { WorkGrid, type WorkItem } from "@/components/work/WorkGrid";
import { FinalCTA } from "@/components/home/FinalCTA";
import { ScreenshotStack } from "@/components/heroes/ScreenshotStack";

export const metadata = pageMeta({
  title: "Our Work — Projects & Case Studies",
  description:
    "Real projects with honest labels: the Orelp real estate platform and its 350k-row migration, the Sanjay Kohlu Wale e-commerce store, the TripNexus travel platform, websites, tools and more.",
  path: "/work",
});

export default function WorkPage() {
  const items: WorkItem[] = projects.map((p, i) => ({
    slug: p.slug,
    number: p.number,
    name: p.name,
    tagline: p.tagline,
    classification: p.classification,
    industry: p.industry,
    filters: p.filters,
    caseStudy: !!p.caseStudy,
    visual: <ProjectVisual project={p} sizes={i < 2 ? "(min-width: 1024px) 55vw, 95vw" : "(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 95vw"} priority={i === 0} className="size-full" />,
  }));

  return (
    <>
      <PageHero
        crumbs={[{ name: "Our Work", href: "/work" }]}
        eyebrow="Our Work"
        title={"Shipped work,\nlabelled honestly."}
        italic="labelled honestly."
        lede="Fourteen projects, each labelled for what it is — client work, personal product, website build, tool or academic project. Real screenshots where they exist; abstract visuals where they don't."
        aside={<ScreenshotStack projects={[projects[0], projects[1], projects[2]]} />}
      />
      <section className="pb-24 sm:pb-32">
        <div className="container-x">
          <WorkGrid items={items} filters={projectFilters} />
        </div>
      </section>
      <FinalCTA title={"Want something\nsimilar built?"} italic="similar built?" />
    </>
  );
}
