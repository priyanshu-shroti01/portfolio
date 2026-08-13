import { Github, Linkedin, Mail } from "lucide-react";
import { NAV_LINKS } from "@/data/navigation";
import { SITE } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-surface-border">
      <div className="mx-auto flex max-w-content flex-col gap-8 px-5 py-12 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-surface-border bg-white/[0.03] font-display text-sm font-bold text-ink">
              {SITE.monogram}
            </span>
            <div>
              <p className="font-display text-sm font-medium text-ink">{SITE.name}</p>
              <p className="text-xs text-ink-faint">{SITE.role}</p>
            </div>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className="text-sm text-ink-muted transition-colors hover:text-ink"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={SITE.github}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-surface-border bg-white/[0.03] text-ink-muted transition-colors hover:border-accent-violet/60 hover:text-ink"
            >
              <Github className="h-4 w-4" />
            </a>
            {SITE.linkedin && (
              <a
                href={SITE.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-surface-border bg-white/[0.03] text-ink-muted transition-colors hover:border-accent-violet/60 hover:text-ink"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            )}
            <a
              href={`mailto:${SITE.email}`}
              aria-label="Email"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-surface-border bg-white/[0.03] text-ink-muted transition-colors hover:border-accent-violet/60 hover:text-ink"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-2 border-t border-surface-border pt-6 sm:flex-row">
          <p className="text-xs text-ink-faint">© {year} {SITE.name}</p>
          <p className="font-mono text-xs text-ink-faint">
            Built with Next.js, TypeScript &amp; Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
