"use client";

import { ArrowUpRight, Github } from "lucide-react";
import Image from "next/image";
import type { Project } from "@/data/projects";
import { Badge } from "@/components/ui/Badge";
import { TiltCard } from "@/components/ui/TiltCard";
import { cn } from "@/lib/utils";

function ProjectMedia({ project }: { project: Project }) {
  const primary = project.image ?? project.images?.[0];

  if (!primary) {
    // Elegant generated placeholder for repos without a screenshot.
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_30%_20%,rgba(124,92,255,0.18),transparent_55%),radial-gradient(circle_at_75%_80%,rgba(34,211,238,0.14),transparent_55%)]">
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "34px 34px",
          }}
        />
        <span className="relative font-mono text-xs uppercase tracking-[0.25em] text-ink-faint">
          {project.category}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={primary}
      alt={`${project.title} — ${project.category}`}
      fill
      sizes="(max-width: 768px) 100vw, 50vw"
      className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
    />
  );
}

export function ProjectCard({ project }: { project: Project }) {
  const featured = project.featured;

  return (
    <TiltCard
      className={cn(
        "flex h-full flex-col",
        featured && "lg:flex-row",
      )}
    >
      {/* Media */}
      <div
        className={cn(
          "relative overflow-hidden border-b border-surface-border",
          featured
            ? "aspect-[16/10] lg:aspect-auto lg:w-1/2 lg:border-b-0 lg:border-r"
            : "aspect-[16/10]",
        )}
      >
        <ProjectMedia project={project} />
        <div className="absolute inset-0 bg-gradient-to-t from-base-900/60 via-transparent to-transparent" />
        <span className="absolute left-4 top-4 rounded-full border border-surface-border bg-base-900/70 px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-accent-cyan backdrop-blur-sm">
          {project.category}
        </span>
      </div>

      {/* Body */}
      <div className={cn("flex flex-1 flex-col gap-5 p-6 sm:p-7", featured && "lg:justify-center")}>
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-xl font-semibold text-ink sm:text-2xl">
            {project.title}
          </h3>
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={`Open the live demo of ${project.title}`}
              className="mt-1 inline-flex shrink-0 items-center gap-1 font-mono text-xs text-accent-cyan transition-colors hover:text-ink"
            >
              Live <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>

        <p className="text-sm leading-relaxed text-ink-muted">{project.description}</p>

        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <Badge key={tech}>{tech}</Badge>
          ))}
        </div>

        <div className="mt-auto flex items-center gap-3 pt-2">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={`View the source of ${project.title} on GitHub`}
              className="inline-flex items-center gap-2 rounded-full border border-surface-border bg-white/[0.03] px-4 py-2 text-xs text-ink transition-colors hover:border-accent-violet/60 hover:bg-white/[0.06]"
            >
              <Github className="h-4 w-4" /> Code
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={`Open the live demo of ${project.title}`}
              className="inline-flex items-center gap-2 rounded-full bg-accent-gradient px-4 py-2 text-xs font-semibold text-base-900"
            >
              Live Demo <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>
    </TiltCard>
  );
}
