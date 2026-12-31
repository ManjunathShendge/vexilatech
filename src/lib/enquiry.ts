import { z } from "zod";

export const budgets = [
  "Below $1,000",
  "$1,000–$3,000",
  "$3,000–$5,000",
  "$5,000–$10,000",
  "$10,000–$25,000",
  "$25,000+",
  "Let's discuss",
] as const;

export const stages = ["Just an idea", "Planning / requirements ready", "Designs ready", "Existing product to improve"] as const;
export const timelines = ["As soon as possible", "Within 1–3 months", "Within 3–6 months", "Flexible"] as const;
export const contactMethods = ["Email", "Phone", "WhatsApp", "Video call"] as const;

const optionalUrl = z
  .string()
  .trim()
  .max(300)
  .refine((v) => v === "" || /^(https?:\/\/)?[\w-]+(\.[\w-]+)+([/?#].*)?$/i.test(v), "Enter a valid website address")
  .optional()
  .default("");

/** Shared by the client form (per-step validation) and the API route (authoritative validation). */
export const enquirySchema = z.object({
  services: z.array(z.string().max(80)).min(1, "Choose at least one service").max(14),
  description: z.string().trim().min(20, "Tell us a little more — at least 20 characters").max(4000),
  website: optionalUrl,
  stage: z.enum(stages, { error: "Choose a project stage" }),
  timeline: z.enum(timelines, { error: "Choose a timeline" }),
  budget: z.enum(budgets, { error: "Choose a budget range" }),
  name: z.string().trim().min(2, "Enter your full name").max(120),
  email: z.email("Enter a valid email address").max(200),
  company: z.string().trim().max(160).optional().default(""),
  phone: z
    .string()
    .trim()
    .max(40)
    .refine((v) => v === "" || /^[+()\d\s-]{6,}$/.test(v), "Enter a valid phone number")
    .optional()
    .default(""),
  country: z.string().trim().min(2, "Enter your country").max(80),
  contactMethod: z.enum(contactMethods, { error: "Choose how we should contact you" }),
  privacy: z.literal(true, { error: "Please accept the privacy notice" }),
});

/** Anti-spam fields: a honeypot, the time the form was rendered, and a per-attempt id for de-duplication. */
export const metaSchema = z.object({
  submissionId: z.uuid(),
  startedAt: z.number().int(),
  hp: z.string().max(0).optional().default(""),
});

export const stepFields = [
  ["services"],
  ["description", "website", "stage", "timeline"],
  ["budget"],
  ["name", "email", "company", "phone", "country", "contactMethod", "privacy"],
] as const;

export type Enquiry = z.infer<typeof enquirySchema>;
