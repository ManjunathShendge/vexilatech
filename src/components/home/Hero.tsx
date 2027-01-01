import { Button } from "@/components/ui/Button";
import { BookCallLink } from "@/components/ui/BookCall";
import { AgentWorkflow, ChatMobile, CommerceApp, CrmDashboard, RealEstate } from "@/components/previews/Interfaces";
import { HeroParallax } from "./HeroParallax";
import { Particles } from "./Particles";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-32 sm:pt-40" aria-labelledby="hero-title">
      <HeroBackdrop />

      <div className="container-x relative flex flex-col items-center text-center">
        <p className="intro-rise glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[11px] tracking-wide text-text-2" style={{ "--d": "250ms" } as React.CSSProperties}>
          <span className="size-1.5 animate-pulse-dot rounded-full bg-lavender" />
          Software Engineering <span className="text-muted">•</span> AI <span className="text-muted">•</span> Digital Growth
        </p>

        <h1 id="hero-title" className="display-xl mt-7 max-w-[15ch]">
          <span className="intro-line">
            <span className="text-gradient" style={{ "--d": "350ms" } as React.CSSProperties}>
              We build software
            </span>
          </span>
          <span className="intro-line">
            <span className="text-gradient" style={{ "--d": "470ms" } as React.CSSProperties}>
              that moves <span className="serif-i text-gradient-accent pr-[0.05em]">businesses forward.</span>
            </span>
          </span>
        </h1>

        <p
          className="intro-rise mt-7 max-w-[38rem] text-base leading-relaxed text-text-2 sm:text-lg"
          style={{ "--d": "650ms" } as React.CSSProperties}
        >
          From websites and custom business software to intelligent AI agents, we design and develop digital solutions that help businesses
          operate smarter and grow faster.
        </p>

        <div className="intro-rise mt-9 flex flex-col items-center gap-3 xs:flex-row" style={{ "--d": "780ms" } as React.CSSProperties}>
          <Button href="/contact" arrow="diagonal" size="lg">
            Start a Project
          </Button>
          <Button href="/work" variant="secondary" size="lg">
            Explore Our Work
          </Button>
        </div>
        <BookCallLink className="intro-rise mt-4" style={{ "--d": "900ms" } as React.CSSProperties} />
      </div>

      {/* Showcase: five concept interfaces settling into a shallow perspective arc. */}
      <div className="relative mt-16 sm:mt-20" aria-label="Concept interfaces showing the kinds of software we build" role="img">
        <HeroParallax>
          <div className="relative mx-auto h-[25rem] max-w-[82rem] [perspective:1800px] sm:h-[30rem] lg:h-[34rem]">
            <Card pos="center" delay={900}>
              <CrmDashboard className="w-[min(34rem,88vw)]" />
            </Card>
            <Card pos="left" delay={1020}>
              <AgentWorkflow className="w-[21rem]" />
            </Card>
            <Card pos="right" delay={1020}>
              <CommerceApp className="w-[19rem]" />
            </Card>
            <Card pos="farLeft" delay={1140}>
              <ChatMobile className="w-[13rem]" />
            </Card>
            <Card pos="farRight" delay={1140}>
              <RealEstate className="w-[17rem]" />
            </Card>
          </div>
        </HeroParallax>
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-bg via-bg/80 to-transparent" />
      </div>
      <p className="container-x relative -mt-6 pb-4 text-center font-mono text-[10px] text-muted">
        Concept interfaces with sample data — see Our Work for shipped projects.
      </p>
    </section>
  );
}

const positions = {
  center: "left-1/2 top-0 z-30 -translate-x-1/2",
  left: "left-1/2 top-16 z-20 hidden -translate-x-[calc(100%+11rem)] md:block [--ry:16deg] [--rz:-2deg]",
  right: "left-1/2 top-16 z-20 hidden translate-x-[11rem] md:block [--ry:-16deg] [--rz:2deg]",
  farLeft: "left-1/2 top-32 z-10 hidden -translate-x-[calc(100%+29rem)] xl:block [--ry:24deg] [--rz:-4deg]",
  farRight: "left-1/2 top-28 z-10 hidden translate-x-[28rem] xl:block [--ry:-24deg] [--rz:4deg]",
};

function Card({ pos, delay, children }: { pos: keyof typeof positions; delay: number; children: React.ReactNode }) {
  return (
    <div className={`absolute ${positions[pos]}`}>
      <div
        className="hero-card [transform-style:preserve-3d]"
        style={{ "--d": `${delay}ms` } as React.CSSProperties}
      >
        <div className="animate-float" style={{ animationDelay: `${delay * 2}ms` }}>
          {children}
        </div>
      </div>
    </div>
  );
}

function HeroBackdrop() {
  return (
    <div aria-hidden className="intro-fade pointer-events-none absolute inset-0 -z-10">
      {/* Vertical beam */}
      <div className="absolute left-1/2 top-0 h-[70%] w-[38rem] -translate-x-1/2 animate-beam bg-[radial-gradient(50%_100%_at_50%_0%,rgba(196,181,253,0.22),rgba(139,92,246,0.08)_40%,transparent_75%)]" />
      <div className="absolute left-1/2 top-0 h-[62%] w-px -translate-x-1/2 bg-gradient-to-b from-white/60 via-lavender/30 to-transparent" />
      <div className="absolute left-1/2 top-0 h-[55%] w-24 -translate-x-1/2 bg-gradient-to-b from-lavender/20 to-transparent blur-2xl" />
      {/* Curved horizon */}
      <div className="absolute left-1/2 top-[56%] aspect-square w-[220vw] -translate-x-1/2 rounded-full border-t border-lavender/25 bg-[radial-gradient(closest-side,#050505_97%,transparent)] shadow-[0_-30px_120px_-20px_rgba(139,92,246,0.45),inset_0_40px_80px_-40px_rgba(139,92,246,0.35)] sm:w-[160vw]" />
      <div className="absolute left-1/2 top-[56%] h-px w-[60vw] -translate-x-1/2 bg-gradient-to-r from-transparent via-white/70 to-transparent blur-[1px]" />
      <Particles />
      <div className="noise absolute inset-0" />
    </div>
  );
}
