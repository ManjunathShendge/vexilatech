import type { Metadata } from "next";
import { homeFaqs } from "@/content/faqs";
import { site } from "@/config/site";
import { Hero } from "@/components/home/Hero";
import { TechMarquee } from "@/components/home/TechMarquee";
import { ServicesBento } from "@/components/home/ServicesBento";
import { ServiceExplorer } from "@/components/home/ServiceExplorer";
import { FeaturedWork } from "@/components/home/FeaturedWork";
import { AISection } from "@/components/home/AISection";
import { Industries } from "@/components/home/Industries";
import { ProcessTimeline } from "@/components/home/ProcessTimeline";
import { WhyUs } from "@/components/home/WhyUs";
import { Gallery } from "@/components/home/Gallery";
import { Testimonials } from "@/components/home/Testimonials";
import { Insights } from "@/components/home/Insights";
import { FinalCTA } from "@/components/home/FinalCTA";
import { SectionHeading } from "@/components/ui/Heading";
import { FAQAccordion } from "@/components/ui/FAQAccordion";

export const metadata: Metadata = {
  title: { absolute: `${site.name} — Custom Software, SaaS & AI Agent Development Company` },
  description:
    "Founder-led software development and AI automation company in Bengaluru. Websites, web apps, CRM/ERP, SaaS products, AI agents and chatbots, plus SEO and GEO — for businesses in the US, UK and Europe.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <TechMarquee />
      <ServicesBento />
      <ServiceExplorer />
      <FeaturedWork />
      <AISection />
      <Industries />
      <section className="section-y border-t border-line/60" aria-labelledby="process-title">
        <div className="container-x">
          <SectionHeading
            eyebrow="How we work"
            title={"From the first conversation\nto the final launch."}
            italic="to the final launch."
            id="process-title"
            className="mb-16"
          />
          <ProcessTimeline />
        </div>
      </section>
      <WhyUs />
      <Gallery />
      <Testimonials />
      <Insights />
      <section className="section-y border-t border-line/60" aria-labelledby="faq-title">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading id="faq-title" eyebrow="FAQ" title={"Questions,\nanswered plainly."} italic="answered plainly." size="md" />
          </div>
          <div className="lg:col-span-8">
            <FAQAccordion faqs={homeFaqs} />
          </div>
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
