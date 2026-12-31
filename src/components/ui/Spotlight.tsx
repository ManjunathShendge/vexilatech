"use client";

import { cn } from "@/lib/utils";

/** A card whose border and surface glow follow the cursor (fine pointers only, via CSS hover). */
export function Spotlight({
  as: Tag = "div",
  className,
  children,
  ...rest
}: { as?: React.ElementType; className?: string; children: React.ReactNode } & React.HTMLAttributes<HTMLElement>) {
  return (
    <Tag
      className={cn("spotlight relative", className)}
      onPointerMove={(e: React.PointerEvent<HTMLElement>) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
