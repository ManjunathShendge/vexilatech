// Local development only: `next dev` serves the contact form API from here.
// Production builds are a static export, and the Cloudflare Worker (src/worker.ts) handles this path.
export { handleEnquiry as POST } from "@/lib/enquiry-handler";
