import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArchDiagram } from "@/components/ArchDiagram";
import { CaseStudyCard, ProjectCard } from "@/components/Cards";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { CASE_STUDIES, getCaseStudy } from "@/data/case-studies";
import { getProject } from "@/data/projects";
import { SITE } from "@/data/site";
import { summarize, type Project } from "@/data/types";
import { PERSON_REF, pageMetadata } from "@/lib/seo";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return CASE_STUDIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const c = getCaseStudy((await params).slug);
  if (!c) return {};
  return pageMetadata({ title: c.title, description: c.dek, path: `/case-studies/${c.slug}`, type: "article" });
}

const PARTS = [
  { key: "symptom", title: "What happened" },
  { key: "cause", title: "How I found the cause" },
  { key: "fix", title: "The fix" },
  { key: "verified", title: "How I verified it" },
  { key: "prevention", title: "What stops it coming back" },
] as const;

export default async function CaseStudyPage({ params }: Params) {
  const study = getCaseStudy((await params).slug);
  if (!study) notFound();

  const projects = study.projects.map(getProject).filter((p): p is Project => Boolean(p));
  const others = CASE_STUDIES.filter((c) => c.slug !== study.slug);
  const i = CASE_STUDIES.findIndex((c) => c.slug === study.slug);
  const more = [...others.slice(i), ...others.slice(0, i)].slice(0, 2);

  return (
    <article>
      <PageHeader
        crumbs={[
          { name: "Case studies", path: "/case-studies" },
          { name: study.title, path: `/case-studies/${study.slug}` },
        ]}
        eyebrow={`${study.area.join(" · ")} · ${study.when}`}
        title={study.title}
        lead={<p>{study.dek}</p>}
      />

      <div className="page-x grid gap-12 py-12 sm:py-16 lg:grid-cols-12 lg:gap-14">
        <div className="grid content-start gap-10 lg:col-span-8">
          {PARTS.map((part, n) => (
            <section key={part.key} aria-labelledby={part.key} className="border-t border-line pt-7">
              <h2 id={part.key} className="flex items-baseline gap-3 font-display text-2xl font-semibold tracking-tight">
                <span aria-hidden className="font-mono text-sm font-normal text-accent-ink">
                  {String(n + 1).padStart(2, "0")}
                </span>
                {part.title}
              </h2>
              <div className="mt-4 grid gap-4 text-[1.05rem] leading-relaxed text-ink-2">
                {study[part.key].map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              {part.key === "fix" && study.diagram && (
                <div className="mt-8">
                  <ArchDiagram diagram={study.diagram} />
                </div>
              )}
            </section>
          ))}

          <p className="border-l-2 border-accent pl-4 font-display text-xl font-semibold leading-snug tracking-tight">
            {study.lesson}
          </p>
        </div>

        <aside aria-label="About this case study" className="lg:col-span-4">
          <div className="grid gap-6 lg:sticky lg:top-24">
            <dl className="grid gap-5 rounded-lg border border-line bg-surface p-5 sm:p-6">
              <div>
                <dt className="eyebrow">When</dt>
                <dd className="mt-1.5 text-ink-2">{study.when}</dd>
              </div>
              <div>
                <dt className="eyebrow">Area</dt>
                <dd className="mt-2">
                  <ul className="flex flex-wrap gap-1.5">
                    {study.area.map((a) => (
                      <li key={a} className="chip">
                        {a}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
              <div>
                <dt className="eyebrow">Note</dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-ink-2">
                  Anonymized: no customers, amounts, ids, server names or providers.
                </dd>
              </div>
            </dl>
            {projects.length > 0 && (
              <div>
                <h2 className="eyebrow">Related projects</h2>
                <ul className="mt-3 grid gap-3">
                  {projects.map((p) => (
                    <li key={p.slug}>
                      <ProjectCard project={summarize(p)} />
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </aside>
      </div>

      <section aria-labelledby="more" className="border-t border-line bg-raised py-12 sm:py-16">
        <div className="page-x">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 id="more" className="font-display text-2xl font-semibold tracking-tight">
              More case studies
            </h2>
            <Link href="/case-studies" className="link text-sm">
              All case studies
            </Link>
          </div>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {more.map((c) => (
              <li key={c.slug}>
                <CaseStudyCard study={c} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: study.title,
          description: study.dek,
          datePublished: study.date,
          dateModified: study.date,
          author: PERSON_REF,
          publisher: PERSON_REF,
          url: `${SITE.url}/case-studies/${study.slug}`,
          mainEntityOfPage: `${SITE.url}/case-studies/${study.slug}`,
          keywords: study.area.join(", "),
        }}
      />
    </article>
  );
}
