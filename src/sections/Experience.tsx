"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { EXPERIENCE } from "@/data/experience";
import { fadeUp, staggerContainer } from "@/lib/motion";

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="Where I've been building."
          description="A growing timeline of the roles and work shaping how I build software."
        />

        <div className="relative mx-auto mt-16 max-w-3xl">
          {/* vertical line */}
          <div
            aria-hidden
            className="absolute left-4 top-2 h-full w-px bg-gradient-to-b from-accent-violet/60 via-surface-border to-transparent sm:left-1/2"
          />

          <motion.ol
            variants={staggerContainer(0.15)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="flex flex-col gap-10"
          >
            {EXPERIENCE.map((item) => (
              <motion.li key={item.company} variants={fadeUp} className="relative pl-12 sm:pl-0">
                {/* node */}
                <span className="absolute left-4 top-1.5 z-10 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full border-2 border-accent-violet bg-base-900 sm:left-1/2">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent-cyan" />
                </span>

                <div className="sm:w-1/2 sm:pr-10">
                  <div className="rounded-2xl border border-surface-border bg-white/[0.02] p-6 transition-colors duration-300 hover:border-accent-violet/40">
                    <div className="mb-3 flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-surface-border bg-white/[0.03] text-accent-violet">
                        <Briefcase className="h-4 w-4" />
                      </span>
                      <div>
                        <h3 className="font-display text-lg font-semibold text-ink">
                          {item.company}
                        </h3>
                        <p className="text-sm text-accent-cyan">{item.role}</p>
                      </div>
                    </div>

                    {item.period && (
                      <p className="mb-3 font-mono text-xs text-ink-faint">{item.period}</p>
                    )}
                    <p className="mb-4 text-sm leading-relaxed text-ink-muted">{item.summary}</p>

                    <ul className="mb-4 flex flex-col gap-2">
                      {item.highlights.map((h) => (
                        <li key={h} className="flex gap-2 text-sm text-ink-muted">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent-violet" />
                          {h}
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2">
                      {item.tags.map((t) => (
                        <Badge key={t}>{t}</Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.li>
            ))}
          </motion.ol>

          <Reveal className="mt-10 text-center">
            <p className="font-mono text-xs text-ink-faint">More to come — this timeline grows.</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
