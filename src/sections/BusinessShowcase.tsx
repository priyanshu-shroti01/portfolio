"use client";

import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { BrowserFrame } from "@/components/business/BrowserFrame";
import { Badge } from "@/components/ui/Badge";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CONCEPTS } from "@/data/concepts";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Client-acquisition showcase: original concept builds for fictional
 * businesses. Every card is labeled "Concept" — nothing is presented as a
 * real client. The screenshots are real captures of the live concept routes.
 */
export function BusinessShowcase() {
  return (
    <section id="websites" className="scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <SectionHeading
          eyebrow="For Businesses"
          title="Websites for businesses."
          description="Modern websites designed to help businesses look credible, reach more customers, and generate more enquiries."
        />

        <p className="mx-auto mt-4 max-w-2xl text-center font-mono text-xs leading-relaxed text-ink-faint">
          The sites below are original concept builds for fictional businesses —
          live, clickable demos that show exactly what I can ship for yours.
        </p>

        <div className="mt-16 flex flex-col gap-20 lg:gap-24">
          {CONCEPTS.map((concept, i) => {
            const reversed = i % 2 === 1;
            return (
              <motion.article
                key={concept.slug}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, ease: EASE }}
                className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14"
              >
                <Link
                  href={concept.href}
                  aria-label={`View the ${concept.name} website concept`}
                  className={cn(
                    "block rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-accent-violet",
                    reversed && "lg:order-2",
                  )}
                >
                  <BrowserFrame
                    desktopSrc={concept.desktopShot}
                    mobileSrc={concept.mobileShot}
                    alt={`${concept.name} — ${concept.industry} website concept`}
                    frameUrl={concept.frameUrl}
                    className="mb-8 sm:mb-10"
                  />
                </Link>

                <div className={cn("flex flex-col gap-5", reversed && "lg:order-1")}>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full border border-accent-cyan/40 bg-accent-cyan/10 px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-accent-cyan">
                      Concept Website
                    </span>
                    <span className="font-mono text-xs uppercase tracking-widest text-ink-faint">
                      {concept.industry}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
                    {concept.name}
                  </h3>

                  <p className="leading-relaxed text-ink-muted">
                    {concept.description}
                  </p>

                  <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {concept.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-ink-muted">
                        <span className="h-1 w-1 shrink-0 rounded-full bg-accent-violet" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {concept.stack.map((tech) => (
                      <Badge key={tech}>{tech}</Badge>
                    ))}
                  </div>

                  <div className="mt-1 flex flex-wrap items-center gap-4">
                    <Link
                      href={concept.href}
                      className="inline-flex items-center gap-2 rounded-full bg-accent-gradient px-5 py-2.5 text-sm font-semibold text-base-900 transition-transform hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-violet focus-visible:ring-offset-2 focus-visible:ring-offset-base"
                    >
                      View Concept <ArrowUpRight className="h-4 w-4" />
                    </Link>
                    <a
                      href="#contact"
                      className="group inline-flex items-center gap-1.5 text-sm text-ink-muted transition-colors hover:text-ink"
                    >
                      Want one like this?
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
