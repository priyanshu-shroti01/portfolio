"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SKILL_GROUPS } from "@/data/skills";
import { fadeUp, staggerContainer } from "@/lib/motion";

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <SectionHeading
          eyebrow="Skills"
          title="The tools I build with."
          description="Grouped by where they sit in the stack — the technologies I reach for across frontend, backend, data, infrastructure, and automation."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, i) => (
            <motion.div
              key={group.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: i * 0.05 }}
              className="group rounded-2xl border border-surface-border bg-white/[0.02] p-6 transition-colors duration-300 hover:border-accent-violet/40 hover:bg-white/[0.03]"
            >
              <div className="mb-5 flex items-center justify-between">
                <h3 className="font-display text-base font-semibold text-ink">{group.title}</h3>
                <span className="font-mono text-xs text-ink-faint">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>

              <motion.ul
                variants={staggerContainer(0.04)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex flex-wrap gap-2"
              >
                {group.items.map((item) => (
                  <motion.li
                    key={item}
                    variants={fadeUp}
                    className="rounded-lg border border-surface-border bg-white/[0.03] px-3 py-1.5 text-sm text-ink-muted transition-colors duration-200 hover:border-accent-cyan/40 hover:text-ink"
                  >
                    {item}
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
