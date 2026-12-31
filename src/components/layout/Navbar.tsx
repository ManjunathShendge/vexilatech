import { categories } from "@/content/categories";
import { servicesByCategory } from "@/content/services";
import { getProject } from "@/content/projects";
import { NavbarClient, type MenuData } from "./NavbarClient";

/** Server wrapper: passes only the slim menu data to the client, not full service content. */
export function Navbar() {
  const featured = getProject("orelp")!;
  const menu: MenuData = {
    categories: categories.map((c) => ({
      id: c.id,
      number: c.number,
      name: c.name,
      items: servicesByCategory(c.id).map((s) => ({ slug: s.slug, name: s.short, summary: s.summary })),
    })),
    featured: {
      href: `/work/${featured.slug}`,
      name: featured.name,
      tagline: featured.tagline,
      image: featured.images[0].src,
      alt: featured.images[0].alt,
    },
  };
  return <NavbarClient menu={menu} />;
}
