"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ThemeToggle } from "./ThemeToggle";

const NAV = [
  { href: "/work", label: "Work" },
  { href: "/case-studies", label: "Case studies" },
  { href: "/clients", label: "For clients" },
  { href: "/about", label: "About" },
];

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname() ?? "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu after navigating to another page.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-bg transition-colors ${
        scrolled || open ? "border-line" : "border-transparent"
      }`}
    >
      <div className="page-x flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          aria-current={pathname === "/" ? "page" : undefined}
          className="group flex shrink-0 items-center gap-2.5 whitespace-nowrap font-display text-[1.05rem] font-semibold tracking-tight"
        >
          <span aria-hidden className="inline-block h-2.5 w-2.5 rounded-[2px] bg-accent" />
          Priyanshu Shroti
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative rounded-md px-3 py-2 text-sm transition-colors hover:text-ink ${
                      active ? "font-medium text-ink" : "text-ink-2"
                    }`}
                  >
                    {item.label}
                    {active && <span aria-hidden className="absolute inset-x-3 -bottom-[1px] h-0.5 bg-accent" />}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <Link href="/about#hire" className="btn-secondary ml-1 hidden sm:inline-flex">
            Hire me
          </Link>
          <Link href="/clients#start" className="btn-primary hidden sm:inline-flex">
            Start a project
          </Link>
          <button
            ref={buttonRef}
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md text-ink lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
          </button>
        </div>
      </div>

      <nav id="mobile-nav" aria-label="Menu" hidden={!open} className="border-t border-line lg:hidden">
        <ul className="page-x flex flex-col py-2">
          {NAV.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`flex min-h-11 items-center gap-2 text-base ${active ? "font-medium text-ink" : "text-ink"}`}
                >
                  {active && <span aria-hidden className="h-1.5 w-1.5 rounded-[1px] bg-accent" />}
                  {item.label}
                </Link>
              </li>
            );
          })}
          <li className="grid grid-cols-2 gap-2 py-2">
            <Link href="/about#hire" onClick={() => setOpen(false)} className="btn-secondary">
              Hire me
            </Link>
            <Link href="/clients#start" onClick={() => setOpen(false)} className="btn-primary">
              Start a project
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
