"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navLinks } from "@/lib/site";
import { services } from "@/lib/services";

export { Logo } from "./Logo";
import { Logo } from "./Logo";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [dd, setDd] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const ddRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpen(false);
    setDd(false);
  }, [pathname]);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setDd(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ddRef.current && !ddRef.current.contains(e.target as Node)) setDd(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const active = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,border-color] duration-300 ${
        scrolled || open ? "border-b border-line bg-ink/85 backdrop-blur-md" : "border-b border-transparent bg-transparent"
      }`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded focus:bg-ember focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <div className="wrap flex h-[72px] items-center justify-between text-paper">
        <Link href="/" aria-label="STAT6 home">
          <Logo />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) =>
            l.dropdown ? (
              <div key={l.href} ref={ddRef} className="relative" onMouseEnter={() => setDd(true)} onMouseLeave={() => setDd(false)}>
                <div className="flex items-center">
                  <Link
                    href={l.href}
                    aria-current={active(l.href) ? "page" : undefined}
                    className={`py-2 pl-3 text-[0.82rem] tracking-wide transition-colors hover:text-ember ${active(l.href) ? "text-ember" : ""}`}
                  >
                    {l.label}
                  </Link>
                  <button
                    type="button"
                    aria-expanded={dd}
                    aria-label="Toggle services menu"
                    onClick={() => setDd((v) => !v)}
                    className="px-2 py-2 hover:text-ember"
                  >
                    <svg width="9" height="6" viewBox="0 0 9 6" aria-hidden="true" className={`transition-transform ${dd ? "rotate-180" : ""}`}>
                      <path d="M1 1l3.5 3.5L8 1" fill="none" stroke="currentColor" strokeWidth="1.4" />
                    </svg>
                  </button>
                </div>
                <div
                  className={`absolute left-1/2 top-full w-[520px] -translate-x-1/2 pt-3 transition-all duration-200 ${
                    dd ? "visible translate-y-0 opacity-100" : "invisible translate-y-1 opacity-0"
                  }`}
                >
                  <div className="grid grid-cols-2 gap-x-6 gap-y-1 border border-line bg-ink p-5 shadow-2xl">
                    {services.map((s) => (
                      <Link
                        key={s.slug}
                        href={`/services/${s.slug}`}
                        className="flex items-baseline justify-between gap-3 border-b border-line/60 py-2.5 text-sm text-paper/80 hover:text-ember"
                      >
                        <span>{s.name}</span>
                        <span className="eyebrow text-[0.6rem] text-stone">{s.pillar}</span>
                      </Link>
                    ))}
                    <Link href="/services" className="col-span-2 pt-3 text-sm text-ember">
                      View all services →
                    </Link>
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active(l.href) ? "page" : undefined}
                className={`px-3 py-2 text-[0.82rem] tracking-wide transition-colors hover:text-ember ${active(l.href) ? "text-ember" : ""}`}
              >
                {l.label}
              </Link>
            )
          )}
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/contact" className="btn btn-primary hidden !px-5 !py-2.5 !text-[0.72rem] sm:inline-flex">
            Start a Project
          </Link>
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-3 w-6" aria-hidden="true">
              <span className={`absolute left-0 h-[1.5px] w-full bg-current transition-all ${open ? "top-[5px] rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-[1.5px] w-full bg-current transition-all ${open ? "top-[5px] -rotate-45" : "top-[10px]"}`} />
            </span>
          </button>
        </div>
      </div>

      <div id="mobile-menu" hidden={!open} className="fixed inset-0 top-[72px] overflow-y-auto bg-ink px-6 pb-28 pt-8 text-paper lg:hidden">
        <nav aria-label="Mobile">
          <ul className="space-y-1">
            {navLinks.map((l) => (
              <li key={l.href} className="border-b border-line">
                <Link href={l.href} className="flex items-center justify-between py-4 text-3xl font-semibold uppercase tracking-tight">
                  {l.label}
                  <span className="text-ember" aria-hidden="true">
                    →
                  </span>
                </Link>
                {l.dropdown && (
                  <ul className="mb-4 grid grid-cols-2 gap-x-4 gap-y-2">
                    {services.map((s) => (
                      <li key={s.slug}>
                        <Link href={`/services/${s.slug}`} className="block py-1 text-sm text-stone hover:text-ember">
                          {s.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
