import { ExternalLink } from "@/components/ui";
import { SITE } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <div className="page-x flex flex-col gap-6 text-sm text-ink-2 sm:flex-row sm:items-center sm:justify-between">
        <p>
          <span className="font-medium text-ink">{SITE.name}</span> · Full-stack and backend engineer · India
        </p>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          <li>
            <a className="link" href={`mailto:${SITE.email}`}>
              Email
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
    </footer>
  );
}
