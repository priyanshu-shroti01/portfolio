"use client";

import { useEffect, useState } from "react";
import type { Category, ProjectSummary as Project } from "@/data/types";
import { ProjectCard } from "./Cards";

type Filter = Category | "all";

function inFilter(p: Project, f: Filter) {
  return f === "all" || p.category === f || (p.alsoIn ?? []).includes(f);
}

/**
 * Every project, grouped by category. The filter buttons narrow the list; the
 * choice is kept in the URL hash so a filtered view can be linked. Without
 * JavaScript the full grouped list is shown.
 */
export function WorkIndex({
  projects,
  categories,
}: {
  projects: Project[];
  categories: { id: Category; label: string; blurb: string }[];
}) {
  const [filter, setFilter] = useState<Filter>("all");

  useEffect(() => {
    const read = () => {
      const hash = window.location.hash.slice(1);
      setFilter(categories.some((c) => c.id === hash) ? (hash as Category) : "all");
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, [categories]);

  const choose = (f: Filter) => {
    setFilter(f);
    const url = f === "all" ? window.location.pathname : `#${f}`;
    window.history.replaceState(null, "", url);
  };

  const count = (f: Filter) => projects.filter((p) => inFilter(p, f)).length;
  const shown = projects.filter((p) => inFilter(p, filter));
  const active = categories.find((c) => c.id === filter);

  return (
    <div>
      <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
        {[{ id: "all" as Filter, label: "All" }, ...categories].map((c) => {
          const on = filter === c.id;
          return (
            <button
              key={c.id}
              type="button"
              aria-pressed={on}
              onClick={() => choose(c.id)}
              className={`inline-flex min-h-11 items-center gap-2 rounded-md border px-3.5 text-sm transition-colors ${
                on ? "border-accent bg-accent text-on-accent" : "border-line-strong bg-surface text-ink hover:border-ink-2"
              }`}
            >
              {c.label}
              <span className={`font-mono text-xs ${on ? "text-on-accent" : "text-ink-3"}`}>{count(c.id)}</span>
            </button>
          );
        })}
      </div>
      <p role="status" className="sr-only">
        {filter === "all" ? `Showing all ${shown.length} projects` : `Showing ${shown.length} projects in ${active?.label}`}
      </p>

      {filter === "all" ? (
        <div className="mt-12 grid gap-14">
          {categories.map((c) => {
            const items = projects.filter((p) => p.category === c.id);
            return (
              <section key={c.id} aria-labelledby={`cat-${c.id}`}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-line pb-3">
                  <h2 id={`cat-${c.id}`} className="font-display text-2xl font-semibold tracking-tight">
                    {c.label}
                  </h2>
                  <p className="text-[0.95rem] text-ink-2">{c.blurb}</p>
                </div>
                <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((p) => (
                    <li key={p.slug}>
                      <ProjectCard project={p} showCategory={false} />
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      ) : (
        <section aria-labelledby="cat-filtered" className="mt-12">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-line pb-3">
            <h2 id="cat-filtered" className="font-display text-2xl font-semibold tracking-tight">
              {active?.label}
            </h2>
            <p className="text-[0.95rem] text-ink-2">{active?.blurb}</p>
          </div>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((p) => (
              <li key={p.slug}>
                <ProjectCard project={p} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
