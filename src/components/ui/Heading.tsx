import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

/** Renders `text` with the `italic` substring set in Instrument Serif italic. `\n` forces a line break. */
export function Italicise({ text, italic, accent = false }: { text: string; italic?: string; accent?: boolean }) {
  const lines = text.split("\n");
  return (
    <>
      {lines.map((line, i) => {
        const idx = italic ? line.indexOf(italic) : -1;
        const content =
          idx === -1 || !italic ? (
            line
          ) : (
            <>
              {line.slice(0, idx)}
              <span className={cn("serif-i pr-[0.06em]", accent && "text-gradient-accent")}>{italic}</span>
              {line.slice(idx + italic.length)}
            </>
          );
        return (
          <span key={i} className="block">
            {content}
          </span>
        );
      })}
    </>
  );
}

type Props = {
  eyebrow?: string;
  title: string;
  italic?: string;
  lede?: React.ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2";
  size?: "lg" | "md";
  className?: string;
  id?: string;
  children?: React.ReactNode;
};

export function SectionHeading({ eyebrow, title, italic, lede, align = "left", as: H = "h2", size = "lg", className, id, children }: Props) {
  return (
    <div className={cn("flex flex-col gap-5", align === "center" && "items-center text-center", className)}>
      {eyebrow && (
        <Reveal as="p" className="eyebrow flex items-center gap-2.5">
          <span aria-hidden className="h-px w-6 bg-gradient-to-r from-transparent to-lavender/70" />
          {eyebrow}
        </Reveal>
      )}
      <Reveal delay={60}>
        <H id={id} className={cn("text-gradient", size === "lg" ? "display-lg" : "display-md", align === "center" && "mx-auto")}>
          <Italicise text={title} italic={italic} />
        </H>
      </Reveal>
      {lede && (
        <Reveal
          as="p"
          delay={120}
          className={cn("max-w-2xl text-base leading-relaxed text-text-2 sm:text-lg", align === "center" && "mx-auto")}
        >
          {lede}
        </Reveal>
      )}
      {children}
    </div>
  );
}
