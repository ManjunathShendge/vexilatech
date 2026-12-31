import Link from "next/link";
import { mainNav } from "@/config/site";
import { Button } from "@/components/ui/Button";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[90vh] items-center overflow-hidden pb-24 pt-36">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[70%] w-[34rem] -translate-x-1/2 bg-[radial-gradient(50%_100%_at_50%_0%,rgba(196,181,253,0.18),transparent_70%)]" />
        <div className="absolute left-1/2 top-0 h-1/2 w-px -translate-x-1/2 bg-gradient-to-b from-white/50 to-transparent" />
        <p className="absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-center font-display text-[42vw] leading-none tracking-[-0.08em] text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.06)]">
          404
        </p>
      </div>
      <div className="container-x flex flex-col items-center text-center">
        <p className="eyebrow">Error 404</p>
        <h1 className="display-lg mt-5 text-gradient">
          This page <span className="serif-i">took a wrong turn.</span>
        </h1>
        <p className="mt-6 max-w-md text-lg text-text-2">The link may be old or mistyped. Here are some places that definitely exist.</p>
        <div className="mt-9 flex flex-col gap-3 xs:flex-row">
          <Button href="/" size="lg">
            Back to home
          </Button>
          <Button href="/contact" variant="secondary" size="lg" arrow="diagonal">
            Start a Project
          </Button>
        </div>
        <ul className="mt-12 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-text-2">
          {mainNav.slice(1).map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="inline-flex min-h-11 items-center hover:text-text">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
