import { Plus } from "lucide-react";
import type { FAQ } from "@/content/types";
import { faqSchema, JsonLd } from "@/lib/schema";

/** Native <details> accordion: keyboard and screen-reader accessible with zero JavaScript. */
export function FAQAccordion({ faqs, schema = true }: { faqs: FAQ[]; schema?: boolean }) {
  return (
    <>
      {schema && <JsonLd data={faqSchema(faqs)} />}
      <div className="border-t border-line">
        {faqs.map((f) => (
          <details key={f.q} className="faq group border-b border-line">
            <summary className="flex min-h-16 cursor-pointer list-none items-center gap-6 py-5 text-left font-display text-lg tracking-tight text-text transition-colors hover:text-lavender sm:text-xl [&::-webkit-details-marker]:hidden">
              <span className="flex-1">{f.q}</span>
              <span className="grid size-9 shrink-0 place-items-center rounded-full border border-line transition-all duration-300 group-open:rotate-45 group-open:border-lavender/50 group-open:text-lavender">
                <Plus aria-hidden className="size-4" />
              </span>
            </summary>
            <p className="max-w-3xl pb-6 pr-14 leading-relaxed text-text-2">{f.a}</p>
          </details>
        ))}
      </div>
    </>
  );
}
