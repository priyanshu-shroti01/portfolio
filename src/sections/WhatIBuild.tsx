"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WHAT_I_BUILD } from "@/data/services";
import { fadeUp, staggerContainer } from "@/lib/motion";

/** Compact engineering-positioning strip directly under the hero. */
export function WhatIBuild() {
  return (
    <section id="build" className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <SectionHeading
          eyebrow="What I Build"
          title="From interfaces to infrastructure."
          align="left"
        />

        <motion.div
          variants={staggerContainer(0.07)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5"
        >
          {WHAT_I_BUILD.map((item) => (
            <motion.div
              key={item.title}
              variants={fadeUp}
              className="group rounded-2xl border border-surface-border bg-white/[0.02] p-5 transition-colors duration-300 hover:border-accent-violet/40 hover:bg-white/[0.04]"
            >
              <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-surface-border bg-white/[0.03] text-accent-violet transition-colors group-hover:text-accent-cyan">
                <item.icon className="h-5 w-5" />
              </span>
              <h3 className="mb-1.5 font-display text-base font-semibold text-ink">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-ink-muted">
                {item.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
