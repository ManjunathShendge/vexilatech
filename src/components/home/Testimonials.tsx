import Image from "next/image";
import { testimonials } from "@/content/testimonials";
import { getProject } from "@/content/projects";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { ProjectVisual } from "@/components/work/ProjectVisual";
import { TestimonialCarousel } from "./TestimonialCarousel";

/** Shows real testimonials when there are any; otherwise a featured case study. Never invented quotes. */
export function Testimonials() {
  if (testimonials.length > 0) {
    return (
      <section className="section-y border-t border-line/60" aria-label="Client testimonials">
        <div className="container-x">
          <TestimonialCarousel
            items={testimonials.map((t) => ({
              ...t,
              projectName: t.project ? getProject(t.project)?.name : undefined,
              avatar: t.image ? <Image src={t.image} alt={t.name} width={48} height={48} className="size-12 rounded-full object-cover" /> : null,
            }))}
          />
        </div>
      </section>
    );
  }

  const p = getProject("tripnexus")!;
  return (
    <section className="section-y relative border-t border-line/60" aria-labelledby="featured-case-title">
      <div className="container-x grid gap-10 lg:grid-cols-12 lg:items-center">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow">Featured case study</p>
          <h2 id="featured-case-title" className="display-md mt-4 text-gradient">
            One platform for <span className="serif-i">very different</span> businesses.
          </h2>
          <p className="mt-5 leading-relaxed text-text-2">{p.summary}</p>
          <ul className="mt-6 flex flex-col gap-3 text-sm text-text-2">
            {p.highlights.map((h) => (
              <li key={h} className="border-l border-lavender/50 pl-3">
                {h}
              </li>
            ))}
          </ul>
          <p className="mt-6 font-mono text-[11px] text-muted">
            {p.classification} · {p.stack.join(" · ")}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={`/work/${p.slug}`} variant="secondary">
              Read the case study
            </Button>
          </div>
        </Reveal>
        <Reveal variant="mask" delay={100} className="lg:col-span-7">
          <div className="grid grid-cols-5 gap-3">
            <ProjectVisual project={p} index={0} sizes="(min-width: 1024px) 40vw, 90vw" className="col-span-5 aspect-[16/10] rounded-2xl border border-line" />
            <ProjectVisual project={p} index={1} sizes="(min-width: 1024px) 22vw, 50vw" className="col-span-3 aspect-[16/10] rounded-2xl border border-line" />
            <ProjectVisual project={p} index={2} sizes="(min-width: 1024px) 16vw, 40vw" className="col-span-2 aspect-[16/10] rounded-2xl border border-line" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
