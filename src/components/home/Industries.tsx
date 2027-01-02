import { industries } from "@/content/industries";
import { getService } from "@/content/services";
import type { PreviewKind } from "@/content/types";
import { SectionHeading } from "@/components/ui/Heading";
import { ServicePreview } from "@/components/previews/ServicePreview";
import { IndustryExplorer, type IndustryItem } from "./IndustryExplorer";

export const previewFor: Record<string, PreviewKind> = {
  "real-estate": "webapp",
  healthcare: "chat",
  "e-commerce": "saas",
  education: "internal",
  "travel-hospitality": "agent",
  "logistics-delivery": "erp",
  "professional-services": "crm",
  "fitness-wellness": "landing",
  retail: "social",
  "startups-saas": "saas",
};

export function Industries({ heading = true }: { heading?: boolean }) {
  const items: IndustryItem[] = industries.map((ind) => ({
    slug: ind.slug,
    name: ind.name,
    problems: ind.problems,
    solutions: ind.solutions,
    services: ind.services.map((s) => ({ slug: s, name: getService(s)?.short ?? s })),
    preview: <ServicePreview kind={previewFor[ind.slug] ?? "webapp"} className="w-full max-w-[24rem]" />,
  }));

  return (
    <section className="section-y relative border-t border-line/60" aria-labelledby={heading ? "industries-title" : undefined}>
      <div className="container-x">
        {heading && (
          <SectionHeading id="industries-title"
            eyebrow="Industries"
            title={"Technology shaped around\nyour industry."}
            italic="your industry."
            lede="Industries we build for and the problems we see in them. Every sector runs on different rules — the software should too."
            className="mb-14"
          />
        )}
        <IndustryExplorer items={items} />
      </div>
    </section>
  );
}
