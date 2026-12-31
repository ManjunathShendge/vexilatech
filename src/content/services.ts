import { servicesA } from "./services-a";
import { servicesB } from "./services-b";
import type { CategoryId, Service } from "./types";

export const services: Service[] = [...servicesA, ...servicesB].sort((a, b) => a.number.localeCompare(b.number));

export const getService = (slug: string) => services.find((s) => s.slug === slug);

export const servicesByCategory = (id: CategoryId) => services.filter((s) => s.category === id);

/** Flagship offerings get extra visual weight across the site. */
export const flagshipSlugs = ["ai-agent-development", "custom-software-development", "saas-development"];
