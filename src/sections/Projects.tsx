"use client";

import { motion } from "framer-motion";
import { Github } from "lucide-react";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PROJECTS } from "@/data/projects";
import { SITE } from "@/data/site";
import { fadeUp, staggerContainer } from "@/lib/motion";

export function Projects() {
  return (
    <section id="work" className="scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <SectionHeading
          eyebrow="Selected Work"
          title="Engineering I've shipped."
          description="A focused selection — full-stack products, developer tooling, automation modules, and infrastructure. Source is on GitHub."
        />

        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2"
        >
          {PROJECTS.map((project) => (
            <motion.div
              key={project.title}
              variants={fadeUp}
              className={project.featured ? "lg:col-span-2" : ""}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-12 flex justify-center">
          <a
            href={SITE.github}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2 rounded-full border border-surface-border bg-white/[0.03] px-6 py-3 text-sm text-ink transition-colors hover:border-accent-violet/60 hover:bg-white/[0.06]"
          >
            <Github className="h-4 w-4" /> More on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
