"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BENEFITS, PROCESS } from "@/data/process";
import { fadeUp, staggerContainer } from "@/lib/motion";

/** The four-step client process, plus the "built for results" standards strip. */
export function Process() {
  return (
    <section id="process" className="scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <SectionHeading
          eyebrow="Process"
          title="How I work."
          description="A clear, structured path from first conversation to launched product — you always know what happens next."
        />

        <motion.ol
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {PROCESS.map((step, i) => (
            <motion.li
              key={step.number}
              variants={fadeUp}
              className="relative rounded-2xl border border-surface-border bg-white/[0.02] p-6 transition-colors duration-300 hover:border-accent-violet/40"
            >
              <span className="font-display text-4xl font-bold text-gradient">
                {step.number}
              </span>
              <h3 className="mb-2 mt-4 font-display text-lg font-semibold text-ink">
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed text-ink-muted">
                {step.description}
              </p>
              {i < PROCESS.length - 1 && (
                <span
                  aria-hidden
                  className="absolute -right-4 top-1/2 hidden h-px w-3 bg-surface-border lg:block"
                />
              )}
            </motion.li>
          ))}
        </motion.ol>

        {/* Built for results */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mt-14 rounded-3xl border border-surface-border bg-white/[0.02] p-8"
        >
          <h3 className="mb-6 text-center font-mono text-xs uppercase tracking-[0.25em] text-accent-violet">
            Built for results
          </h3>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
            {BENEFITS.map((benefit) => (
              <li
                key={benefit.label}
                className="flex items-center gap-2.5 text-sm text-ink-muted"
              >
                <benefit.icon className="h-4 w-4 shrink-0 text-accent-cyan" />
                {benefit.label}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
