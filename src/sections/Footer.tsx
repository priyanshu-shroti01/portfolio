import Link from "next/link";
import { ExternalLink } from "@/components/ui";
import { CASE_STUDIES } from "@/data/case-studies";
import { CATEGORIES } from "@/data/projects";
import { ROLE_MAILTO, SITE } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="page-x grid gap-4 border-b border-line py-8 sm:grid-cols-2">
        <p className="leading-relaxed text-ink-2">
          <span className="font-medium text-ink">Hiring?</span> I&apos;m looking for a full-time full-stack, backend or
          applied-AI role.{" "}
          <a href={ROLE_MAILTO} className="link">
            Email me
          </a>
        </p>
        <p className="leading-relaxed text-ink-2">
          <span className="font-medium text-ink">Need something built?</span> Websites, integrations and AI agents.{" "}
          <Link href="/clients#start" className="link">
            Start a project
          </Link>
        </p>
      </div>

      <div className="page-x grid gap-8 py-10 text-sm sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="flex items-center gap-2.5 font-display text-base font-semibold text-ink">
            <span aria-hidden className="inline-block h-2.5 w-2.5 rounded-[2px] bg-accent" />
            {SITE.name}
          </p>
          <p className="mt-2 leading-relaxed text-ink-2">Full-stack and backend engineer · India</p>
        </div>
        <nav aria-label="Work">
          <h2 className="eyebrow">Work</h2>
          <ul className="mt-3 grid gap-2">
            <li>
              <Link className="link" href="/work">
                All projects
              </Link>
            </li>
            {CATEGORIES.map((c) => (
              <li key={c.id}>
                <Link className="link" href={`/work#${c.id}`}>
                  {c.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="More">
          <h2 className="eyebrow">More</h2>
          <ul className="mt-3 grid gap-2">
            <li>
              <Link className="link" href="/case-studies">
                Case studies ({CASE_STUDIES.length})
              </Link>
            </li>
            <li>
              <Link className="link" href="/clients">
                For clients
              </Link>
            </li>
            <li>
              <Link className="link" href="/clients#concepts">
                Concept websites
              </Link>
            </li>
            <li>
              <Link className="link" href="/about">
                About
              </Link>
            </li>
          </ul>
        </nav>
        <div>
          <h2 className="eyebrow">Contact</h2>
          <ul className="mt-3 grid gap-2">
            <li>
              <a className="link break-all" href={`mailto:${SITE.email}`}>
                {SITE.email}
              </a>
            </li>
            <li>
              <ExternalLink href={SITE.linkedin}>LinkedIn</ExternalLink>
            </li>
            <li>
              <ExternalLink href={SITE.github}>GitHub</ExternalLink>
            </li>
            <li>
              <ExternalLink href={SITE.sourceRepo}>Source of this site</ExternalLink>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
