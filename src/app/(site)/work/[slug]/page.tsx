import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArchDiagram } from "@/components/ArchDiagram";
import { BuildMedia } from "@/components/BuildMedia";
import { CaseStudyCard, ProjectCard } from "@/components/Cards";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { ExternalLink } from "@/components/ui";
import { getCaseStudy } from "@/data/case-studies";
import { CATEGORIES, PROJECTS, categoryLabel, getProject } from "@/data/projects";
import { SITE } from "@/data/site";
import type { Media, Project } from "@/data/types";
import { summarize } from "@/data/types";
import { PERSON_REF, pageMetadata } from "@/lib/seo";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return pageMetadata({ title: project.name, description: project.tagline, path: `/work/${project.slug}` });
}

const WIDE = "(min-width: 1216px) 760px, (min-width: 1024px) 62vw, 100vw";

function MediaBlock({ media }: { media: Media[] }) {
  if (media.length === 0) return null;
  const [first, second, ...rest] = media;
  if (first.kind === "loop" && second) {
    return (
      <div className="grid grid-cols-[minmax(0,0.42fr)_minmax(0,1fr)] items-start gap-3 sm:gap-4">
        <BuildMedia media={first} sizes="(min-width: 1024px) 260px, 35vw" />
        <BuildMedia media={second} sizes="(min-width: 1024px) 500px, 60vw" />
      </div>
    );
  }
  return (
    <div className="grid gap-6">
      {[first, second, ...rest].filter(Boolean).map((m) => (
        <BuildMedia key={m.src} media={m} sizes={WIDE} />
      ))}
    </div>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="border-t border-line pt-8">
      <h2 id={id} className="font-display text-2xl font-semibold tracking-tight sm:text-[1.7rem]">
        {title}
      </h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-3">
      {items.map((line) => (
        <li key={line} className="flex gap-3 leading-relaxed text-ink-2">
          <span aria-hidden className="mt-[0.62rem] h-1.5 w-1.5 shrink-0 rounded-[1px] bg-accent" />
          <span>{line}</span>
        </li>
      ))}
    </ul>
  );
}

function jsonLd(p: Project) {
  const url = `${SITE.url}/work/${p.slug}`;
  const base = {
    "@context": "https://schema.org",
    "@type": p.schemaType,
    name: p.name,
    description: p.tagline,
    url,
    author: PERSON_REF,
    creator: PERSON_REF,
    keywords: p.stack.join(", "),
  };
  const repo = p.links.find((l) => l.href.startsWith("https://github.com/"))?.href;
  if (p.schemaType === "SoftwareSourceCode") return { ...base, codeRepository: repo, programmingLanguage: p.stack.slice(0, 3) };
  if (p.schemaType === "SoftwareApplication") return { ...base, applicationCategory: "BusinessApplication", operatingSystem: "Web" };
  if (p.schemaType === "WebSite") return { ...base, url: p.links[0]?.href ?? url, mainEntityOfPage: url };
  return base;
}

export default async function ProjectPage({ params }: Params) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const siblings = PROJECTS.filter((p) => p.category === project.category);
  const idx = siblings.findIndex((p) => p.slug === project.slug);
  const prev = siblings[idx - 1];
  const next = siblings[idx + 1];
  const related = (project.related ?? []).map(getProject).filter((p): p is Project => Boolean(p));
  const studies = (project.caseStudies ?? []).map(getCaseStudy).filter((c) => c !== undefined);
  const category = CATEGORIES.find((c) => c.id === project.category)!;

  return (
    <article>
      <PageHeader
        crumbs={[
          { name: "Work", path: "/work" },
          { name: project.name, path: `/work/${project.slug}` },
        ]}
        eyebrow={
          <>
            <Link href={`/work#${category.id}`} className="underline decoration-line-strong underline-offset-4 hover:decoration-accent-ink">
              {category.label}
            </Link>{" "}
            · {project.status}
          </>
        }
        title={project.name}
        lead={<p>{project.tagline}</p>}
      >
        {project.links.length > 0 && (
          <ul className="mt-7 flex flex-wrap gap-2">
            {project.links.map((l, i) => (
              <li key={l.href}>
                <ExternalLink href={l.href} className={i === 0 ? "btn-primary" : "btn-secondary"}>
                  {l.label}
                </ExternalLink>
              </li>
            ))}
          </ul>
        )}
      </PageHeader>

      <div className="page-x grid gap-12 py-12 sm:py-16 lg:grid-cols-12 lg:gap-14">
        <div className="grid content-start gap-12 lg:col-span-8">
          <Section id="what" title="What it is">
            <div className="grid gap-4 text-[1.05rem] leading-relaxed text-ink-2">
              {project.overview.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            {project.media.length > 0 && (
              <div className="mt-8">
                <MediaBlock media={project.media} />
              </div>
            )}
          </Section>

          <Section id="how" title="How it works">
            <Bullets items={project.how} />
            {project.diagram && (
              <div className="mt-8">
                <ArchDiagram diagram={project.diagram} />
              </div>
            )}
          </Section>

          <Section id="decisions" title="Decisions that mattered">
            <ol className="grid gap-6">
              {project.decisions.map((d, i) => (
                <li key={d.title} className="grid gap-1 sm:grid-cols-[2.5rem_1fr]">
                  <span aria-hidden className="font-mono text-sm text-accent-ink sm:pt-0.5">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-semibold leading-snug">{d.title}</h3>
                    <p className="mt-1 leading-relaxed text-ink-2">{d.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Section>

          {project.sections?.map((s, i) => (
            <Section key={s.title} id={`more-${i}`} title={s.title}>
              <div className="grid gap-4 leading-relaxed text-ink-2">
                {s.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </Section>
          ))}
        </div>

        <aside aria-label="Project facts" className="lg:col-span-4">
          <dl className="grid gap-6 rounded-lg border border-line bg-surface p-5 sm:p-6 lg:sticky lg:top-24">
            <div>
              <dt className="eyebrow">Who it&apos;s for</dt>
              <dd className="mt-1.5 leading-relaxed text-ink-2">{project.audience}</dd>
            </div>
            <div>
              <dt className="eyebrow">Status</dt>
              <dd className="mt-1.5 leading-relaxed text-ink-2">{project.status}</dd>
            </div>
            <div>
              <dt className="eyebrow">Code</dt>
              <dd className="mt-1.5 leading-relaxed text-ink-2">{project.code}</dd>
            </div>
            <div>
              <dt className="eyebrow">Stack</dt>
              <dd className="mt-2">
                <ul className="flex flex-wrap gap-1.5">
                  {project.stack.map((s) => (
                    <li key={s} className="chip">
                      {s}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
            {project.links.length > 0 && (
              <div>
                <dt className="eyebrow">Links</dt>
                <dd className="mt-1.5">
                  <ul className="grid gap-1.5 text-[0.95rem]">
                    {project.links.map((l) => (
                      <li key={l.href}>
                        <ExternalLink href={l.href}>{l.label}</ExternalLink>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            )}
          </dl>
        </aside>
      </div>

      {studies.length > 0 && (
        <section aria-labelledby="studies" className="border-t border-line bg-raised py-12 sm:py-16">
          <div className="page-x">
            <h2 id="studies" className="font-display text-2xl font-semibold tracking-tight">
              Case studies from this project
            </h2>
            <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {studies.map((c) => (
                <li key={c.slug}>
                  <CaseStudyCard study={c} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section aria-labelledby="related" className="border-t border-line py-12 sm:py-16">
          <div className="page-x">
            <h2 id="related" className="font-display text-2xl font-semibold tracking-tight">
              Related work
            </h2>
            <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {related.slice(0, 3).map((p) => (
                <li key={p.slug}>
                  <ProjectCard project={summarize(p)} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <nav aria-label={`More in ${categoryLabel(project.category)}`} className="border-t border-line py-8">
        <div className="page-x flex flex-wrap items-center justify-between gap-4 text-sm">
          {prev ? (
            <Link href={`/work/${prev.slug}`} className="group inline-flex min-h-11 items-center gap-2">
              <ArrowLeft aria-hidden className="h-4 w-4 text-ink-3 group-hover:text-accent-ink" />
              <span>
                <span className="block text-ink-3">Previous</span>
                <span className="link">{prev.name}</span>
              </span>
            </Link>
          ) : (
            <span />
          )}
          <Link href="/work" className="link">
            All work
          </Link>
          {next ? (
            <Link href={`/work/${next.slug}`} className="group inline-flex min-h-11 items-center gap-2 text-right">
              <span>
                <span className="block text-ink-3">Next</span>
                <span className="link">{next.name}</span>
              </span>
              <ArrowRight aria-hidden className="h-4 w-4 text-ink-3 group-hover:text-accent-ink" />
            </Link>
          ) : (
            <span />
          )}
        </div>
      </nav>

      <JsonLd data={jsonLd(project)} />
    </article>
  );
}
