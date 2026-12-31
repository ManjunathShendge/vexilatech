import {
  siDocker,
  siFirebase,
  siGooglegemini,
  siMongodb,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPython,
  siRazorpay,
  siReact,
  siSupabase,
  siTailwindcss,
  siTypescript,
} from "simple-icons";
import { Reveal } from "@/components/ui/Reveal";
import { Marquee } from "./Marquee";

type Tech = { name: string; path?: string };

/** Logos from simple-icons. OpenAI's mark isn't distributed there, so it is shown as a wordmark. */
const tech: Tech[] = [
  { name: "React", path: siReact.path },
  { name: "Next.js", path: siNextdotjs.path },
  { name: "TypeScript", path: siTypescript.path },
  { name: "Node.js", path: siNodedotjs.path },
  { name: "Python", path: siPython.path },
  { name: "Tailwind CSS", path: siTailwindcss.path },
  { name: "PostgreSQL", path: siPostgresql.path },
  { name: "Supabase", path: siSupabase.path },
  { name: "Firebase", path: siFirebase.path },
  { name: "MongoDB", path: siMongodb.path },
  { name: "OpenAI" },
  { name: "Google Gemini", path: siGooglegemini.path },
  { name: "Docker", path: siDocker.path },
  { name: "Razorpay", path: siRazorpay.path },
];

export function TechMarquee() {
  return (
    <section aria-labelledby="tech-title" className="relative border-y border-line/60 bg-bg-2/40 py-14 sm:py-16">
      <div className="container-x mb-8 flex flex-col items-center gap-2 text-center">
        <Reveal as="h2" id="tech-title" className="font-display text-lg tracking-tight text-text-2 sm:text-xl">
          Built with technologies <span className="serif-i text-text">we trust.</span>
        </Reveal>
        <p className="text-xs text-muted">The tools we build with — not clients or partners.</p>
      </div>
      <Marquee label="Technology logos">
        {tech.map((t) => (
          <li key={t.name} className="flex shrink-0 items-center gap-2.5 px-7 text-text-2/80 transition-colors hover:text-text sm:px-9">
            {t.path ? (
              <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden>
                <path d={t.path} />
              </svg>
            ) : (
              <span aria-hidden className="grid size-5 place-items-center rounded-full border border-current text-[8px] font-bold">
                AI
              </span>
            )}
            <span className="whitespace-nowrap font-display text-[0.95rem] tracking-tight">{t.name}</span>
          </li>
        ))}
      </Marquee>
    </section>
  );
}
