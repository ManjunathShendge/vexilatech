import { projects } from "@/content/projects";
import { SectionHeading } from "@/components/ui/Heading";
import { Button } from "@/components/ui/Button";
import { ProjectVisual } from "@/components/work/ProjectVisual";
import { ProjectCarousel, type CarouselItem } from "./ProjectCarousel";

export function FeaturedWork() {
  const items: CarouselItem[] = projects.map((p, i) => ({
    slug: p.slug,
    number: p.number,
    name: p.name,
    summary: p.summary,
    classification: p.classification,
    industry: p.industry,
    stack: p.stack,
    visual: <ProjectVisual project={p} sizes="(min-width: 1024px) 40vw, 80vw" priority={i === 0} className="size-full" />,
  }));

  return (
    <section className="section-y relative overflow-hidden" aria-labelledby="work-title">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/3 h-[40rem] w-[60rem] -translate-x-1/2 rounded-full bg-accent/10 blur-[140px]" />
      <div className="container-x relative">
        <div className="mb-14 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading id="work-title" eyebrow="Selected Work" title={"Real products.\nReal engineering."} italic="Real engineering." />
          <div className="flex flex-col items-start gap-4 lg:max-w-sm lg:pb-3">
            <p className="text-text-2">
              Fourteen projects, labelled honestly — client work, personal products and an academic project — with real screenshots wherever
              they exist.
            </p>
            <Button href="/work" variant="secondary">
              View All Projects
            </Button>
          </div>
        </div>
      </div>
      <ProjectCarousel items={items} />
    </section>
  );
}
