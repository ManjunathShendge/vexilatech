"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { mainNav, site } from "@/config/site";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/ui/Logo";

export type MenuData = {
  categories: { id: string; number: string; name: string; items: { slug: string; name: string; summary: string }[] }[];
  featured: { href: string; name: string; tagline: string; image: string; alt: string };
};

const isActive = (pathname: string, href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

export function NavbarClient({ menu }: { menu: MenuData }) {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const megaId = useId();
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const megaBtn = useRef<HTMLButtonElement>(null);

  // Hide on downward scroll, reveal on upward scroll.
  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 12);
        if (Math.abs(y - last) > 6) {
          setHidden(y > last && y > 160);
          last = y;
        }
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on route change. Adjusting state during render is React's recommended pattern for this.
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setMegaOpen(false);
    setMobileOpen(false);
  }

  useEffect(() => {
    document.documentElement.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  const closeMega = useCallback((focusButton = false) => {
    setMegaOpen(false);
    if (focusButton) megaBtn.current?.focus();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (megaOpen) closeMega(true);
      setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [megaOpen, closeMega]);

  const openSoon = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMegaOpen(true);
  };
  const closeSoon = () => {
    closeTimer.current = setTimeout(() => setMegaOpen(false), 140);
  };

  return (
    <>
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-[var(--ease-out)] intro-fade",
        hidden && !megaOpen && !mobileOpen ? "-translate-y-[120%]" : "translate-y-0",
      )}
    >
      <div className="container-x pt-3 sm:pt-4">
        <nav
          aria-label="Main"
          className={cn(
            "relative flex h-14 items-center justify-between rounded-full pl-4 pr-2 transition-[background-color,border-color,box-shadow] duration-300 sm:pl-5",
            scrolled || megaOpen
              ? "glass bg-[rgba(10,10,12,0.72)] shadow-[0_10px_40px_-12px_rgba(0,0,0,0.8)]"
              : "border border-transparent",
          )}
        >
          <Logo />

          <ul className="hidden items-center gap-1 lg:flex">
            {mainNav.map((item) => {
              const active = isActive(pathname, item.href);
              if (item.href === "/services") {
                return (
                  <li key={item.href} onPointerEnter={openSoon} onPointerLeave={closeSoon} className="relative">
                    <div className="flex items-center">
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={cn(navLink, active && "text-text")}
                      >
                        {item.label}
                        <ActiveBar active={active} />
                      </Link>
                      <button
                        ref={megaBtn}
                        type="button"
                        aria-expanded={megaOpen}
                        aria-controls={megaId}
                        aria-label="Show all services"
                        onClick={() => setMegaOpen((o) => !o)}
                        className="-ml-2 grid size-8 place-items-center rounded-full text-text-2 transition-colors hover:text-text"
                      >
                        <ChevronDown aria-hidden className={cn("size-3.5 transition-transform duration-300", megaOpen && "rotate-180")} />
                      </button>
                    </div>
                  </li>
                );
              }
              return (
                <li key={item.href}>
                  <Link href={item.href} aria-current={active ? "page" : undefined} className={cn(navLink, active && "text-text")}>
                    {item.label}
                    <ActiveBar active={active} />
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              className="group hidden min-h-10 items-center gap-1.5 rounded-full bg-text px-4 text-sm font-medium text-black transition-colors hover:bg-white sm:inline-flex"
            >
              Start a Project
              <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            <button
              type="button"
              className="grid size-11 place-items-center rounded-full text-text lg:hidden"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              onClick={() => setMobileOpen((o) => !o)}
            >
              {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>

          {/* Mega menu */}
          <div
            id={megaId}
            onPointerEnter={openSoon}
            onPointerLeave={closeSoon}
            className={cn(
              "absolute inset-x-0 top-[calc(100%+0.6rem)] hidden origin-top lg:block",
              "transition-[opacity,transform,visibility] duration-300 ease-[var(--ease-out)]",
              megaOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0",
            )}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node) && e.relatedTarget !== megaBtn.current) setMegaOpen(false);
            }}
          >
            <div className="glass grid grid-cols-[repeat(4,minmax(0,1fr))_17rem] gap-6 rounded-3xl bg-[rgba(10,10,12,0.92)] p-6 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)]">
              {menu.categories.map((c) => (
                <div key={c.id}>
                  <p className="eyebrow mb-3 flex items-center gap-2">
                    <span className="text-lavender/80">{c.number}</span> {c.name}
                  </p>
                  <ul className="flex flex-col">
                    {c.items.map((s) => (
                      <li key={s.slug}>
                        <Link
                          href={`/services/${s.slug}`}
                          tabIndex={megaOpen ? 0 : -1}
                          className="group block rounded-xl px-2.5 py-2 -mx-2.5 transition-colors hover:bg-white/[0.04] focus-visible:bg-white/[0.04]"
                        >
                          <span className="block text-sm text-text">{s.name}</span>
                          <span className="mt-0.5 line-clamp-1 block text-xs text-muted">{s.summary}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <Link
                href={menu.featured.href}
                tabIndex={megaOpen ? 0 : -1}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-card"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={menu.featured.image}
                    alt={menu.featured.alt}
                    fill
                    sizes="272px"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between gap-3 p-4">
                  <div>
                    <p className="eyebrow mb-1.5">Featured work</p>
                    <p className="font-display text-base text-text">{menu.featured.name}</p>
                    <p className="mt-1 text-xs leading-relaxed text-text-2">{menu.featured.tagline}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs text-lavender">
                    Read the case study <ArrowUpRight aria-hidden className="size-3.5" />
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </nav>
      </div>
    </header>

    {/* Outside the header: its transform would otherwise make it the containing block for this fixed overlay. */}
    <MobileMenu open={mobileOpen} menu={menu} pathname={pathname} />
    </>
  );
}

const navLink =
  "relative inline-flex min-h-10 items-center px-3.5 text-sm text-text-2 transition-colors duration-200 hover:text-text";

function ActiveBar({ active }: { active: boolean }) {
  return (
    <span
      aria-hidden
      className={cn(
        "absolute inset-x-3.5 -bottom-0.5 h-px origin-left bg-gradient-to-r from-lavender/0 via-lavender to-lavender/0 transition-transform duration-300",
        active ? "scale-x-100" : "scale-x-0",
      )}
    />
  );
}

function MobileMenu({ open, menu, pathname }: { open: boolean; menu: MenuData; pathname: string }) {
  const [expanded, setExpanded] = useState<string | null>(null);
  return (
    <div
      id="mobile-menu"
      className={cn(
        "fixed inset-0 z-40 overflow-y-auto bg-[#050505]/[0.97] backdrop-blur-xl transition-[opacity,visibility] duration-300 lg:hidden",
        open ? "visible opacity-100" : "invisible opacity-0",
      )}
      aria-hidden={!open}
      inert={!open}
    >
      <div className="container-x flex min-h-full flex-col pb-10 pt-24">
        <ul className="flex flex-col">
          {mainNav.map((item) =>
            item.href === "/services" ? (
              <li key={item.href} className="border-b border-line">
                <div className="flex items-center justify-between">
                  <Link href="/services" className="flex min-h-16 flex-1 items-center font-display text-3xl tracking-tight text-text">
                    Services
                  </Link>
                  <button
                    type="button"
                    className="grid size-12 place-items-center text-text-2"
                    aria-label="Toggle service categories"
                    aria-expanded={expanded !== null}
                    onClick={() => setExpanded((e) => (e ? null : menu.categories[0].id))}
                  >
                    <ChevronDown aria-hidden className={cn("size-5 transition-transform", expanded && "rotate-180")} />
                  </button>
                </div>
                {expanded !== null && (
                  <div className="pb-4">
                    {menu.categories.map((c) => (
                      <div key={c.id} className="border-t border-line/60">
                        <button
                          type="button"
                          className="flex min-h-12 w-full items-center justify-between text-left text-sm text-text-2"
                          aria-expanded={expanded === c.id}
                          onClick={() => setExpanded(c.id)}
                        >
                          <span>
                            <span className="mr-2 font-mono text-xs text-lavender/80">{c.number}</span>
                            {c.name}
                          </span>
                          <ChevronDown aria-hidden className={cn("size-4 transition-transform", expanded === c.id && "rotate-180")} />
                        </button>
                        {expanded === c.id && (
                          <ul className="grid grid-cols-1 gap-1 pb-3 xs:grid-cols-2">
                            {c.items.map((s) => (
                              <li key={s.slug}>
                                <Link href={`/services/${s.slug}`} className="flex min-h-11 items-center rounded-lg px-3 text-[0.95rem] text-text hover:bg-white/5">
                                  {s.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </li>
            ) : (
              <li key={item.href} className="border-b border-line">
                <Link
                  href={item.href}
                  aria-current={isActive(pathname, item.href) ? "page" : undefined}
                  className="flex min-h-16 items-center font-display text-3xl tracking-tight text-text aria-[current=page]:text-lavender"
                >
                  {item.label}
                </Link>
              </li>
            ),
          )}
          <li className="border-b border-line">
            <Link href="/contact" className="flex min-h-16 items-center font-display text-3xl tracking-tight text-text">
              Contact
            </Link>
          </li>
        </ul>
        <div className="mt-auto flex flex-col gap-6 pt-10">
          <div className="flex flex-col gap-1 text-sm text-text-2">
            <a href={`mailto:${site.contact.email}`} className="flex min-h-11 items-center hover:text-text">
              {site.contact.email}
            </a>
            <a href={site.contact.phoneHref} className="flex min-h-11 items-center hover:text-text">
              {site.contact.phone}
            </a>
            <p className="text-muted">
              {site.location.city}, {site.location.country} · {site.availability}
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-text px-6 font-medium text-black"
          >
            Start a Project <ArrowUpRight aria-hidden className="size-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
