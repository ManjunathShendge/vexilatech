import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getTool } from "@/content/tools";
import { getService } from "@/content/services";
import { JsonLd, webApplicationSchema } from "@/lib/schema";
import { formatDate, pageMeta } from "@/lib/utils";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeading } from "@/components/ui/Heading";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { FinalCTA } from "@/components/home/FinalCTA";
import { MissedLeadCalculator } from "@/components/tools/MissedLeadCalculator";

const tool = getTool("missed-lead-revenue-calculator")!;
const path = `/tools/${tool.slug}`;

export const metadata = pageMeta({
  title: "Missed Lead Revenue Calculator (Free, No Sign-up)",
  description:
    "Estimate the monthly and annual revenue that missed or slow-followed enquiries may represent, with gross profit, net benefit and ROI. Runs in your browser.",
  path,
});

const formulas = [
  ["Missed enquiries", "Monthly enquiries × missed %"],
  ["Recoverable enquiries", "Missed enquiries × recoverable %"],
  ["Potential additional customers", "Recoverable enquiries × conversion rate"],
  ["Potential monthly revenue", "Additional customers × average revenue per customer"],
  ["Potential annual revenue", "Potential monthly revenue × 12"],
  ["Potential monthly gross profit", "Potential monthly revenue × gross profit margin"],
  ["Estimated monthly net benefit", "Monthly gross profit − monthly solution cost"],
  ["Estimated ROI", "Net benefit ÷ monthly solution cost × 100 (only when cost is above zero)"],
];

const faqs = [
  {
    q: "Is the result the revenue I will gain?",
    a: "No. It estimates what missed enquiries may be worth under the assumptions you enter. Some missed enquiries would never have bought, and recovering the rest depends on how quickly and well they are followed up. Treat the figure as a reason to investigate, not a forecast.",
  },
  {
    q: "What is the difference between revenue, gross profit and net benefit?",
    a: "Revenue is what customers pay. Gross profit is revenue minus the direct cost of delivering what they bought, which is why the margin field matters. Net benefit subtracts what you spend each month on the solution that recovers the leads. ROI compares that net benefit with the solution cost.",
  },
  {
    q: "How do I find my missed enquiry rate?",
    a: "Take a recent month and count enquiries from every channel: forms, calls, WhatsApp, email and marketplaces. Then count how many received no reply, or a reply after the customer had moved on. Your phone system's missed-call log and your inbox are good places to start.",
  },
  {
    q: "Does the currency selector convert between currencies?",
    a: "No. It changes the currency symbol used to display your figures. Enter your amounts in the currency you select.",
  },
  {
    q: "Are my figures sent anywhere?",
    a: "No. The calculation runs in your browser. We don't store or transmit the numbers you enter.",
  },
];

export default function MissedLeadCalculatorPage() {
  const related = ["chatbot-development", "ai-agent-development", "crm-development"].map(getService).filter((s) => s !== undefined);
  return (
    <>
      <JsonLd data={webApplicationSchema({ name: tool.name, description: metadata.description as string, href: path })} />
      <PageHero
        crumbs={[
          { name: "Tools", href: "/tools" },
          { name: tool.name, href: path },
        ]}
        eyebrow="Free tool · Lead follow-up"
        title={"Missed Lead\nRevenue Calculator"}
        italic="Revenue Calculator"
        lede="Estimate what enquiries that go unanswered, or are answered too late, may be worth to your business. Adjust the recovery rate to keep the estimate realistic."
      />

      <section className="pb-20 sm:pb-28">
        <div className="container-x">
          <MissedLeadCalculator />
          <p className="mt-6 max-w-3xl text-xs leading-relaxed text-muted">
            Estimates only. Results depend entirely on the figures you enter and are not a guarantee of recoverable income. Last reviewed{" "}
            <time dateTime={tool.updated}>{formatDate(tool.updated)}</time>.
          </p>
        </div>
      </section>

      <section className="section-y border-t border-line/60 bg-bg-2/50">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Transparent maths" title="How the estimate is calculated" italic="calculated" size="md" />
            <p className="mt-6 leading-relaxed text-text-2">
              Every figure comes from these formulas and nothing else. ROI is only shown when you enter a margin and a monthly cost above zero.
            </p>
          </div>
          <div className="lg:col-span-7">
            <div className="overflow-x-auto rounded-2xl border border-line">
              <table className="w-full min-w-[30rem] text-left text-sm">
                <caption className="sr-only">Calculator formulas</caption>
                <tbody>
                  {formulas.map(([k, f]) => (
                    <tr key={k} className="border-b border-line last:border-0 align-top">
                      <th scope="row" className="px-5 py-4 font-medium text-text">
                        {k}
                      </th>
                      <td className="px-5 py-4 font-mono text-xs leading-relaxed text-text-2">{f}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section className="section-y border-t border-line/60">
        <div className="container-x grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Worked example" title="An illustrative upper bound" italic="upper bound" size="md" />
            <p className="mt-6 leading-relaxed text-text-2">
              A business receives 300 enquiries a month and misses 20% of them: 60 enquiries. If every one could be recovered and 10% converted, that is 6 extra
              customers. At $3,000 per customer, that is $18,000 a month, or $216,000 a year.
            </p>
            <p className="mt-4 leading-relaxed text-text-2">
              Recovering 100% of missed enquiries is unrealistic, which is why this is an upper bound. At 50% recovery the same business would see 3 extra customers
              and $9,000 a month. Use figures from your own records.
            </p>
          </div>
          <div>
            <SectionHeading eyebrow="Reducing missed leads" title="What usually helps" italic="helps" size="md" />
            <ul className="mt-6 flex flex-col gap-3 text-text-2">
              <li className="border-l border-lavender/50 pl-4">Instant acknowledgement, so the enquirer knows someone will reply.</li>
              <li className="border-l border-lavender/50 pl-4">Every enquiry assigned to an owner, with a reminder if it is untouched.</li>
              <li className="border-l border-lavender/50 pl-4">Routine questions answered out of hours, with a person taking over for anything else.</li>
              <li className="border-l border-lavender/50 pl-4">One place that shows all enquiries, whichever channel they arrived through.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section-y border-t border-line/60 bg-bg-2/50">
        <div className="container-x">
          <SectionHeading eyebrow="Related services" title="Ways to follow up faster" italic="faster" size="md" className="mb-10" />
          <div className="grid gap-4 md:grid-cols-3">
            {related.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`} className="panel group flex flex-col p-6 transition-colors hover:border-line-strong">
                <span className="flex items-center justify-between font-display text-xl tracking-tight text-text">
                  {s.name}
                  <ArrowUpRight aria-hidden className="size-4 text-text-2 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
                <span className="mt-2 text-sm leading-relaxed text-text-2">{s.summary}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y border-t border-line/60">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="FAQ" title="About this calculator" size="md" />
          </div>
          <div className="lg:col-span-8">
            <FAQAccordion faqs={faqs} />
          </div>
        </div>
      </section>

      <FinalCTA
        title={"Want to see where\nyour leads slip?"}
        italic="your leads slip?"
        text="Walk us through one recent enquiry. We'll look at where the follow-up slowed down and what would be worth changing first."
        primaryHref="/contact?service=chatbot-development"
      />
    </>
  );
}
