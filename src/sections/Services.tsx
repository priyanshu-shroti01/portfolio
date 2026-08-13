"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";
import { SERVICES } from "@/data/services";
import { fadeUp, staggerContainer } from "@/lib/motion";

export function Services() {
  return (
    <section id="services" className="scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <SectionHeading
          eyebrow="Capabilities"
          title="What I build."
          description="From full applications to the infrastructure and automation behind them — the kinds of work I take on."
        />

        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {SERVICES.map((service) => (
            <motion.div key={service.title} variants={fadeUp} className="h-full">
              <TiltCard className="h-full" intensity={5}>
                <div className="flex h-full flex-col gap-4 p-6">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-surface-border bg-white/[0.03] text-accent-violet">
                    <service.icon className="h-6 w-6" />
                  </span>
                  <h3 className="font-display text-lg font-semibold text-ink">
                    {service.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-muted">
                    {service.description}
                  </p>
                  <div className="mt-auto flex flex-wrap gap-2 pt-2">
                    {service.points.map((p) => (
                      <span
                        key={p}
                        className="rounded-md bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-ink-faint"
                      >
                        {p}
                      </span>
                    ))}
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
