import Link from "next/link";
import type { ReactNode } from "react";
import { JsonLd } from "./JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";

export type Crumb = { name: string; path: string };

/** Breadcrumb trail (visible and as JSON-LD). The last crumb is the current page. */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const trail = [{ name: "Home", path: "/" }, ...items];
  return (
    <>
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-ink-3">
          {trail.map((c, i) => {
            const last = i === trail.length - 1;
            return (
              <li key={c.path} className="flex items-center gap-2">
                {last ? (
                  <span aria-current="page" className="text-ink-2">
                    {c.name}
                  </span>
                ) : (
                  <>
                    <Link href={c.path} className="underline decoration-line-strong underline-offset-4 hover:text-ink hover:decoration-accent-ink">
                      {c.name}
                    </Link>
                    <span aria-hidden>/</span>
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd data={breadcrumbJsonLd(trail)} />
    </>
  );
}

/** Top of an inner page: breadcrumbs, eyebrow, the page's h1 and a lead paragraph. */
export function PageHeader({
  crumbs,
  eyebrow,
  title,
  lead,
  children,
}: {
  crumbs: Crumb[];
  eyebrow?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="border-b border-line">
      <div className="page-x pb-10 pt-8 sm:pb-14 sm:pt-12">
        <Breadcrumbs items={crumbs} />
        {eyebrow && <p className="eyebrow mt-8">{eyebrow}</p>}
        <h1 className="mt-3 max-w-[22ch] font-display text-[clamp(2.1rem,5.4vw,3.8rem)] font-bold leading-[1.03] tracking-[-0.022em]">
          {title}
        </h1>
        {lead && <div className="mt-5 max-w-[64ch] text-[1.08rem] leading-relaxed text-ink-2 sm:text-lg">{lead}</div>}
        {children}
      </div>
    </header>
  );
}
