export type Testimonial = {
  name: string;
  company: string;
  role: string;
  quote: string;
  project?: string; // project slug
  /** Only add a photo the client has supplied and approved. */
  image?: string;
};

/**
 * Authentic, client-approved testimonials only. While this list is empty the
 * homepage shows a featured case study in place of the testimonial carousel.
 */
export const testimonials: Testimonial[] = [];
