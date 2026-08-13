"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";
import { OFFERINGS, PRICING_NOTE } from "@/data/offerings";
import { fadeUp, staggerContainer } from "@/lib/motion";

/** Client-facing services — what businesses can hire me to build. */
export function Offerings() {
  return (
    <section id="services" className="scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <SectionHeading
          eyebrow="Services"
          title="What I can build for you."
          description="From a first business website to a full product with AI inside — scoped, designed and shipped end to end."
        />

        <motion.div
          variants={staggerContainer(0.07)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {OFFERINGS.map((service) => (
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
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-12 flex flex-col items-center gap-5 text-center">
          <p className="font-mono text-sm text-ink-muted">{PRICING_NOTE}</p>
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 rounded-full border border-surface-border bg-white/[0.03] px-6 py-3 text-sm text-ink transition-colors hover:border-accent-violet/60 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-violet"
          >
            Discuss Your Project
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
