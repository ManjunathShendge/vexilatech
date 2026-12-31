import { projects } from "@/content/projects";
import { SectionHeading } from "@/components/ui/Heading";
import { ServicePreview } from "@/components/previews/ServicePreview";
import { AgentWorkflow, ChatMobile, CommerceApp, CrmDashboard, RealEstate } from "@/components/previews/Interfaces";
import { GalleryWall, type GalleryTile } from "./GalleryWall";

export function Gallery() {
  const shots: GalleryTile[] = projects.flatMap((p) =>
    p.images.map((img) => ({ kind: "image" as const, src: img.src, alt: img.alt, name: p.name, caption: img.caption, href: `/work/${p.slug}` })),
  );
  const concepts: GalleryTile[] = [
    { kind: "concept", name: "CRM dashboard", caption: "Concept interface", node: <CrmDashboard className="w-[30rem]" /> },
    { kind: "concept", name: "AI agent workflow", caption: "Concept interface", node: <AgentWorkflow className="w-[24rem]" /> },
    { kind: "concept", name: "E-commerce admin", caption: "Concept interface", node: <CommerceApp className="w-[22rem]" /> },
    { kind: "concept", name: "Chat assistant", caption: "Concept interface", node: <ChatMobile className="w-[14rem]" /> },
    { kind: "concept", name: "Listings dashboard", caption: "Concept interface", node: <RealEstate className="w-[20rem]" /> },
    { kind: "concept", name: "SaaS tenant admin", caption: "Concept interface", node: <ServicePreview kind="saas" className="w-[22rem]" /> },
    { kind: "concept", name: "Multi-agent run", caption: "Concept interface", node: <ServicePreview kind="agentic" className="w-[22rem]" /> },
    { kind: "concept", name: "Inventory module", caption: "Concept interface", node: <ServicePreview kind="erp" className="w-[22rem]" /> },
    { kind: "concept", name: "Content calendar", caption: "Concept interface", node: <ServicePreview kind="social" className="w-[22rem]" /> },
  ];

  // Interleave real screenshots and concepts across three rows without repeats.
  const all = shots.flatMap((s, i) => (concepts[i] ? [s, concepts[i]] : [s]));
  const rows: GalleryTile[][] = [[], [], []];
  all.forEach((t, i) => rows[i % 3].push(t));

  return (
    <section className="section-y relative overflow-hidden border-t border-line/60" aria-labelledby="gallery-title">
      <div className="container-x mb-14">
        <SectionHeading id="gallery-title"
          eyebrow="In the details"
          title={"Screens, systems\nand small decisions."}
          italic="small decisions."
          lede="Screenshots from shipped projects alongside concept interfaces we build in-house. Concepts are labelled as such."
        />
      </div>
      <GalleryWall rows={rows} />
    </section>
  );
}
