import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export function LegalPage({ title, href, updated, children }: { title: string; href: string; updated: string; children: React.ReactNode }) {
  return (
    <article className="relative isolate overflow-hidden pb-24 pt-32 sm:pb-32 sm:pt-40">
      <div aria-hidden className="intro-fade pointer-events-none absolute inset-x-0 top-0 -z-10 h-[40rem]">
        <div className="absolute left-1/2 top-0 h-full w-[46rem] -translate-x-1/2 bg-[radial-gradient(50%_100%_at_50%_0%,rgba(196,181,253,0.14),transparent_70%)]" />
        <div className="absolute left-1/2 top-0 h-64 w-px -translate-x-1/2 bg-gradient-to-b from-white/40 to-transparent" />
      </div>
      <div className="container-x">
        <Breadcrumbs items={[{ name: title, href }]} />
        <div className="mx-auto max-w-3xl">
          <h1 className="display-lg text-gradient">{title}</h1>
          <p className="mt-4 font-mono text-xs text-muted">Last updated {updated}</p>
          <div className="prose-v mt-12">{children}</div>
        </div>
      </div>
    </article>
  );
}
