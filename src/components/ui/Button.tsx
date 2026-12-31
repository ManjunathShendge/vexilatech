import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Magnetic } from "./Magnetic";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  arrow?: "diagonal" | "right" | "none";
  size?: "md" | "lg";
  className?: string;
  external?: boolean;
};

const styles = {
  primary:
    "bg-text text-black hover:bg-white shadow-[0_0_0_1px_rgba(255,255,255,0.2),0_8px_30px_-8px_rgba(196,181,253,0.45)]",
  secondary: "glass text-text hover:border-line-strong hover:bg-white/[0.06]",
  ghost: "text-text-2 hover:text-text px-0!",
};

export function Button({ href, children, variant = "primary", arrow = "right", size = "md", className, external }: Props) {
  const Icon = arrow === "diagonal" ? ArrowUpRight : ArrowRight;
  const cls = cn(
    "group/btn inline-flex min-h-11 items-center justify-center gap-2 rounded-full font-medium transition-[background-color,border-color,color] duration-200",
    size === "lg" ? "px-7 py-3.5 text-[0.95rem]" : "px-5 py-2.5 text-sm",
    styles[variant],
    className,
  );
  const inner = (
    <>
      <span>{children}</span>
      {arrow !== "none" && (
        <Icon
          aria-hidden
          className={cn(
            "size-4 transition-transform duration-200 ease-out",
            arrow === "diagonal"
              ? "group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
              : "group-hover/btn:translate-x-1",
          )}
        />
      )}
    </>
  );
  const el = external ? (
    <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
  return variant === "primary" ? <Magnetic>{el}</Magnetic> : el;
}

export function TextLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={cn(
        "group/tl inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-text transition-colors hover:text-lavender",
        className,
      )}
    >
      <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-300 group-hover/tl:bg-[length:100%_1px]">
        {children}
      </span>
      <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover/tl:translate-x-1" />
    </Link>
  );
}
