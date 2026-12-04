import Link from "next/link";
import { SectionHead } from "@/components/ui";
import { PRINCIPLES } from "@/data/principles";
import { getProject } from "@/data/projects";

export function Approach({ index = "02" }: { index?: string }) {
  return (
    <section aria-labelledby="approach-title" id="approach" className="border-y border-line bg-raised py-16 sm:py-24">
      <div className="page-x">
        <SectionHead id="approach-title" index={index} label="Approach" title="The same rules in every system.">
          <p>
            Most of the engineering in these projects is deciding what software is not allowed to do on its own. These
            are the rules I keep coming back to, and where each one runs today.
          </p>
        </SectionHead>

        <ol className="mt-12 border-t border-line">
          {PRINCIPLES.map((p, i) => (
            <li key={p.rule} className="grid gap-3 border-b border-line py-6 md:grid-cols-12 md:gap-8">
              <p className="font-mono text-sm text-accent-ink md:col-span-1">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="font-display text-xl font-semibold leading-snug tracking-tight md:col-span-4">{p.rule}</h3>
              <p className="leading-relaxed text-ink-2 md:col-span-4">{p.detail}</p>
              <ul aria-label="Where it runs" className="flex flex-wrap content-start gap-x-4 gap-y-1.5 text-sm md:col-span-3">
                {p.where.map((slug) => {
                  const project = getProject(slug);
                  if (!project) return null;
                  return (
                    <li key={slug}>
                      <Link href={`/work/${slug}`} className="link">
                        {project.name}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
