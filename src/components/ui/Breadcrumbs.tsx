import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { breadcrumbSchema, JsonLd } from "@/lib/schema";

export function Breadcrumbs({ items }: { items: { name: string; href: string }[] }) {
  const all = [{ name: "Home", href: "/" }, ...items];
  return (
    <>
      <JsonLd data={breadcrumbSchema(all)} />
      <nav aria-label="Breadcrumb" className="mb-8">
        <ol className="flex flex-wrap items-center gap-1 font-mono text-xs text-muted">
          {all.map((item, i) => (
            <li key={item.href} className="flex items-center gap-1">
              {i > 0 && <ChevronRight aria-hidden className="size-3 opacity-60" />}
              {i === all.length - 1 ? (
                <span aria-current="page" className="text-text-2">
                  {item.name}
                </span>
              ) : (
                <Link href={item.href} className="inline-flex min-h-8 items-center transition-colors hover:text-text">
                  {item.name}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
