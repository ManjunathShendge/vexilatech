"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

let observer: IntersectionObserver | null = null;

function getObserver() {
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer?.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.08 },
    );
  }
  return observer;
}

type Props<T extends React.ElementType> = {
  as?: T;
  delay?: number;
  variant?: "up" | "mask";
  className?: string;
  children?: React.ReactNode;
} & Omit<React.ComponentPropsWithoutRef<T>, "as" | "className" | "children">;

/** Fades content up (or unmasks it) as it enters the viewport. Fully visible without JS. */
export function Reveal<T extends React.ElementType = "div">({
  as,
  delay = 0,
  variant = "up",
  className,
  children,
  ...rest
}: Props<T>) {
  const Tag = (as ?? "div") as React.ElementType;
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = getObserver();
    obs.observe(el);
    return () => obs.unobserve(el);
  }, []);

  return (
    <Tag
      ref={ref}
      data-reveal={variant === "mask" ? "mask" : ""}
      className={cn(className)}
      style={{ "--d": `${delay}ms` } as React.CSSProperties}
      {...rest}
    >
      {children}
    </Tag>
  );
}
