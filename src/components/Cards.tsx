import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { CaseStudy, ProjectSummary } from "@/data/types";
import { categoryLabel } from "@/data/categories";

/** A project in a list. The whole card is one link, named by the project's title. */
export function ProjectCard({
  project,
  headingLevel = 3,
  showCategory = true,
}: {
  project: ProjectSummary;
  headingLevel?: 2 | 3;
  showCategory?: boolean;
}) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <article className="group relative flex h-full flex-col rounded-lg border border-line bg-surface p-5 transition-colors hover:border-line-strong sm:p-6">
      {showCategory && <p className="eyebrow mb-2">{categoryLabel(project.category)}</p>}
      <H className=" font-display text-xl font-semibold leading-snug tracking-tight">
        <Link
          href={`/work/${project.slug}`}
          className="after:absolute after:inset-0 after:rounded-lg after:content-[''] group-hover:underline group-hover:decoration-accent-ink group-hover:underline-offset-4"
        >
          {project.name}
        </Link>
      </H>
      <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-2">{project.tagline}</p>
      <div className="mt-4 flex items-end justify-between gap-4 pt-1 sm:mt-auto">
        <p className="font-mono text-xs leading-relaxed text-ink-3">{project.status}</p>
        <ArrowRight aria-hidden className="h-4 w-4 shrink-0 text-ink-3 transition-colors group-hover:text-accent-ink" />
      </div>
    </article>
  );
}

export function CaseStudyCard({ study, headingLevel = 3 }: { study: CaseStudy; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <article className="group relative flex h-full flex-col rounded-lg border border-line bg-surface p-5 transition-colors hover:border-line-strong sm:p-6">
      <p className="eyebrow">
        {study.area.slice(0, 2).join(" · ")} · {study.when}
      </p>
      <H className="mt-2 font-display text-xl font-semibold leading-snug tracking-tight">
        <Link
          href={`/case-studies/${study.slug}`}
          className="after:absolute after:inset-0 after:rounded-lg after:content-[''] group-hover:underline group-hover:decoration-accent-ink group-hover:underline-offset-4"
        >
          {study.title}
        </Link>
      </H>
      <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-2">{study.dek}</p>
      <p className="mt-4 border-l-2 border-accent pl-3 text-sm italic leading-relaxed text-ink-2 sm:mt-auto">{study.lesson}</p>
    </article>
  );
}
