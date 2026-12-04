"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ThemeToggle } from "./ThemeToggle";

const NAV = [
  { href: "#builds", label: "Builds" },
  { href: "#approach", label: "Approach" },
  { href: "#clients", label: "For clients" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
        <a href="#top" className="group flex shrink-0 items-center gap-2.5 whitespace-nowrap font-display text-[1.05rem] font-semibold tracking-tight">
          <span aria-hidden className="inline-block h-2.5 w-2.5 rounded-[2px] bg-accent" />
          Priyanshu Shroti
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="rounded-md px-3 py-2 text-sm text-ink-2 transition-colors hover:text-ink"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <a href="#hire" className="btn-secondary ml-1 hidden sm:inline-flex">
            Hire me
          </a>
          <a href="#start" className="btn-secondary hidden sm:inline-flex">
            Start a project
          </a>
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

      <nav
        id="mobile-nav"
        aria-label="Menu"
        hidden={!open}
        className="border-t border-line lg:hidden"
      >
        <ul className="page-x flex flex-col py-2">
          {NAV.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex min-h-11 items-center text-base text-ink"
              >
                {item.label}
              </a>
            </li>
          ))}
          <li className="grid grid-cols-2 gap-2 py-2">
            <a href="#hire" onClick={() => setOpen(false)} className="btn-secondary">
              Hire me
            </a>
            <a href="#start" onClick={() => setOpen(false)} className="btn-secondary">
              Start a project
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
