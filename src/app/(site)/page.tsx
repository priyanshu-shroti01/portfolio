import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { CaseStudyCard, ProjectCard } from "@/components/Cards";
import { JsonLd } from "@/components/JsonLd";
import { SectionHead } from "@/components/ui";
import { CASE_STUDIES } from "@/data/case-studies";
import { SERVICES } from "@/data/clients";
import { CATEGORIES, FEATURED, PROJECTS } from "@/data/projects";
import { ROLE_MAILTO, SITE } from "@/data/site";
import { summarize } from "@/data/types";
import { personJsonLd } from "@/lib/person";
import { pageMetadata } from "@/lib/seo";
import { Approach } from "@/sections/Approach";
import { Hero } from "@/sections/Hero";

export const metadata = pageMetadata({ title: SITE.title, description: SITE.description, path: "/", absoluteTitle: true });

const HOME_CASES = ["forged-payment-callback", "cpanel-plugin-root-escalations", "server-move-and-routing-outage"];

export default function Home() {
  const cases = HOME_CASES.map((slug) => CASE_STUDIES.find((c) => c.slug === slug)!);
  return (
    <>
      <Hero />

      <section aria-labelledby="selected-title" className="py-16 sm:py-24">
        <div className="page-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead id="selected-title" index="01" label="Selected work" title="The strongest of what I've built.">
              <p>
                A business I run, the platforms under it, agents with approval gates and public code. Each one has a page
                with how it works and the decisions that mattered.
              </p>
            </SectionHead>
            <Link href="/work" className="btn-secondary">
              All {PROJECTS.length} projects <ArrowRight aria-hidden className="h-4 w-4" />
            </Link>
          </div>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURED.slice(0, 6).map((p) => (
              <li key={p.slug}>
                <ProjectCard project={summarize(p)} />
              </li>
            ))}
          </ul>

          <nav aria-labelledby="paths-title" className="mt-14">
            <h3 id="paths-title" className="eyebrow">
              Or browse by kind of work
            </h3>
            <ul className="mt-4 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
              {CATEGORIES.map((c) => {
                const n = PROJECTS.filter((p) => p.category === c.id || p.alsoIn?.includes(c.id)).length;
                return (
                  <li key={c.id} className="bg-surface">
                    <Link href={`/work#${c.id}`} className="group flex h-full flex-col p-5 transition-colors hover:bg-raised">
                      <span className="font-medium group-hover:underline group-hover:decoration-accent-ink group-hover:underline-offset-4">
                        {c.label}
                      </span>
                      <span className="mt-1 text-sm leading-relaxed text-ink-2">{c.blurb}</span>
                      <span className="mt-3 font-mono text-xs text-accent-ink">
                        {n} {n === 1 ? "project" : "projects"}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </section>

      <Approach index="02" />

      <section aria-labelledby="cases-title" className="py-16 sm:py-24">
        <div className="page-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead id="cases-title" index="03" label="Case studies" title="How I debug in production.">
              <p>
                Real incidents I found and fixed: the symptom, how I found the cause, the fix, how I verified it and what
                stops it coming back.
              </p>
            </SectionHead>
            <Link href="/case-studies" className="btn-secondary">
              All {CASE_STUDIES.length} case studies <ArrowRight aria-hidden className="h-4 w-4" />
            </Link>
          </div>
          <ul className="mt-10 grid gap-4 lg:grid-cols-3">
            {cases.map((c) => (
              <li key={c.slug}>
                <CaseStudyCard study={c} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="two-title" className="border-t border-line bg-raised py-16 sm:py-24">
        <div className="page-x">
          <SectionHead id="two-title" index="04" label="Work with me" title="Two ways in." />
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div id="hire" className="flex flex-col rounded-lg border border-line bg-surface p-6 sm:p-8">
              <p className="eyebrow text-accent-ink">For employers</p>
              <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight">Hiring for a full-time role</h3>
              <p className="mt-3 leading-relaxed text-ink-2">
                I&apos;m looking for a full-stack, backend or applied-AI engineering role. I&apos;m from India, with a
                B.Tech. in Computer Science and Engineering from GD Goenka University.
              </p>
              <div className="mt-6 flex flex-wrap gap-2 sm:mt-auto sm:pt-6">
                <a href={ROLE_MAILTO} className="btn-primary">
                  Email me about a role
                </a>
                <Link href="/about" className="btn-secondary">
                  About me
                </Link>
              </div>
            </div>
            <div id="start" className="flex flex-col rounded-lg border border-line bg-surface p-6 sm:p-8">
              <p className="eyebrow text-accent-ink">For clients</p>
              <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight">Need something built?</h3>
              <ul className="mt-3 grid gap-1.5 text-ink-2">
                {SERVICES.map((s) => (
                  <li key={s.title} className="flex gap-3 leading-relaxed">
                    <span aria-hidden className="mt-[0.62rem] h-1.5 w-1.5 shrink-0 rounded-[1px] bg-accent" />
                    {s.title}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-2 sm:mt-auto sm:pt-6">
                <Link href="/clients#start" className="btn-primary">
                  Start a project <ArrowRight aria-hidden className="h-4 w-4" />
                </Link>
                <Link href="/clients" className="btn-secondary">
                  How a project runs
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <JsonLd data={personJsonLd} />
    </>
  );
}
