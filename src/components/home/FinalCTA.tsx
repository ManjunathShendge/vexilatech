import { Button } from "@/components/ui/Button";
import { bookingHref } from "@/components/ui/BookCall";
import { CursorLight } from "./CursorLight";

export function FinalCTA({
  title = "Have something\nin mind?",
  italic = "in mind?",
  text = "Tell us what you want to build, improve or automate. Let's explore the right solution for your business.",
  primaryHref = "/contact",
}: {
  title?: string;
  italic?: string;
  text?: string;
  primaryHref?: string;
}) {
  const [l1, l2] = title.split("\n");
  return (
    <section className="relative isolate overflow-hidden border-t border-line/60 py-28 sm:py-40" aria-labelledby="cta-title">
      <CursorLight />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(60%_55%_at_50%_100%,rgba(139,92,246,0.28),transparent_70%)]" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-px bg-gradient-to-r from-transparent via-lavender/60 to-transparent" />
      <div className="container-x flex flex-col items-center text-center">
        <h2 id="cta-title" className="display-xl text-gradient">
          <span className="block">{l1}</span>
          {l2 && (
            <span className="block">
              {italic && l2.includes(italic) ? (
                <>
                  {l2.replace(italic, "")}
                  <span className="serif-i text-gradient-accent pr-[0.05em]">{italic}</span>
                </>
              ) : (
                l2
              )}
            </span>
          )}
        </h2>
        <p className="mt-7 max-w-xl text-lg leading-relaxed text-text-2">{text}</p>
        <div className="mt-10 flex flex-col items-center gap-3 xs:flex-row">
          <Button href={primaryHref} arrow="diagonal" size="lg">
            Start a Project
          </Button>
          {bookingHref ? (
            <Button href={bookingHref} variant="secondary" size="lg" external>
              Book a 30-min Call
            </Button>
          ) : (
            <Button href="/contact?intent=idea" variant="secondary" size="lg">
              Discuss Your Idea
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
