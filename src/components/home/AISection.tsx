import { SectionHeading } from "@/components/ui/Heading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { AIWorkflowDemo } from "./AIWorkflowDemo";

export function AISection({ cta = true }: { cta?: boolean }) {
  return (
    <section className="section-y relative isolate overflow-hidden border-t border-line/60" aria-labelledby="ai-title">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[36rem] w-[70rem] -translate-x-1/2 bg-[radial-gradient(50%_50%_at_50%_0%,rgba(99,102,241,0.16),transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(60%_50%_at_50%_30%,#000,transparent)]" />
      </div>
      <div className="container-x">
        <div className="mb-12 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHeading id="ai-title"
              eyebrow="AI & Automation"
              title={"What if your business\ncould work around the clock?"}
              italic="around the clock?"
              lede="Connect your conversations, business data and everyday tools with intelligent agents that can respond, organise and take action."
            />
          </div>
          {cta && (
            <Reveal delay={120} className="flex flex-col items-start gap-4 lg:col-span-5 lg:items-end lg:pb-3 lg:text-right">
              <p className="text-sm text-muted lg:max-w-xs">
                A simulated walkthrough using local sample data. Choose a scenario and run it to watch each step.
              </p>
              <Button href="/ai-solutions" variant="secondary">
                Explore AI Solutions
              </Button>
            </Reveal>
          )}
        </div>
        <Reveal>
          <AIWorkflowDemo />
        </Reveal>
      </div>
    </section>
  );
}
