"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Github, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useActiveSection } from "@/hooks/useActiveSection";
import { NAV_LINKS } from "@/data/navigation";
import { SITE } from "@/data/site";
import { cn } from "@/lib/utils";

const SECTION_IDS = NAV_LINKS.map((l) => l.id);

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-surface-border bg-base-900/70 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-content items-center justify-between px-5 sm:px-8"
      >
        {/* Monogram */}
        <a
          href="#home"
          className="group flex items-center gap-2 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-accent-violet"
          aria-label={`${SITE.name} — home`}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-surface-border bg-white/[0.03] font-display text-sm font-bold text-ink transition-colors group-hover:border-accent-violet/60">
            {SITE.monogram}
          </span>
          <span className="hidden font-display text-sm font-medium tracking-wide text-ink sm:inline">
            {SITE.name}
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 rounded-full border border-surface-border bg-white/[0.03] px-2 py-1.5 backdrop-blur-md md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = active === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "relative rounded-full px-3.5 py-1.5 text-sm transition-colors duration-200",
                  isActive ? "text-ink" : "text-ink-muted hover:text-ink",
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 -z-10 rounded-full bg-white/[0.07]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {link.label}
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <a
            href={SITE.github}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="GitHub profile"
            className="hidden h-9 w-9 items-center justify-center rounded-full border border-surface-border bg-white/[0.03] text-ink-muted transition-colors hover:border-accent-violet/60 hover:text-ink sm:flex"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href="#contact"
            className="hidden rounded-full bg-accent-gradient px-4 py-2 text-sm font-semibold text-base-900 transition-transform hover:scale-[1.03] md:inline-block"
          >
            Let&apos;s Connect
          </a>

          {/* Mobile toggle */}
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-surface-border bg-white/[0.03] text-ink md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="border-b border-surface-border bg-base-900/95 backdrop-blur-xl md:hidden"
          >
            <div className="mx-auto flex max-w-content flex-col gap-1 px-5 py-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "rounded-xl px-4 py-3 text-base transition-colors",
                    active === link.id
                      ? "bg-white/[0.06] text-ink"
                      : "text-ink-muted hover:bg-white/[0.03] hover:text-ink",
                  )}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-2 rounded-xl bg-accent-gradient px-4 py-3 text-center text-base font-semibold text-base-900"
              >
                Let&apos;s Connect
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
