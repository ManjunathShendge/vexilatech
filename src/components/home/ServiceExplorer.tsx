import { categories } from "@/content/categories";
import { services } from "@/content/services";
import { SectionHeading } from "@/components/ui/Heading";
import { ServicePreview } from "@/components/previews/ServicePreview";
import { ServiceExplorerClient, type ExplorerItem } from "./ServiceExplorerClient";

export function ServiceExplorer() {
  const items: ExplorerItem[] = services.map((s) => ({
    slug: s.slug,
    number: s.number,
    name: s.short,
    title: s.name,
    category: categories.find((c) => c.id === s.category)!.name,
    categoryId: s.category,
    summary: s.summary,
    deliverables: s.deliverables.slice(0, 6),
    preview: <ServicePreview kind={s.preview} className="w-full max-w-[27rem]" />,
  }));

  return (
    <section className="section-y relative border-t border-line/60 bg-bg-2/50" aria-labelledby="explorer-title">
      <div className="container-x">
        <SectionHeading id="explorer-title"
          eyebrow="Service Explorer"
          title="What can we build for you?"
          italic="build for you?"
          lede="Pick a service to see what it involves, what you get, and the kind of interface it usually produces."
          className="mb-12"
        />
        <ServiceExplorerClient items={items} groups={categories.map((c) => ({ id: c.id, name: c.name, number: c.number }))} />
      </div>
    </section>
  );
}
