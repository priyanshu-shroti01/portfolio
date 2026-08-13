"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github, Linkedin } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SITE } from "@/data/site";
import { EASE } from "@/lib/motion";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="relative overflow-hidden rounded-4xl border border-surface-border bg-white/[0.02] px-6 py-16 text-center sm:px-12 sm:py-20"
        >
          {/* glow accents */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-0 h-64 w-[70%] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(124,92,255,0.22),transparent_65%)] blur-3xl"
          />

          <div className="relative flex flex-col items-center gap-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-surface-border bg-white/[0.03] px-4 py-1.5 font-mono text-xs uppercase tracking-[0.25em] text-accent-violet">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-cyan" />
              Contact
            </span>

            <h2 className="max-w-2xl font-display text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">
              Have an idea, product, or system to build?{" "}
              <span className="bg-accent-gradient bg-clip-text text-transparent">
                Let&apos;s talk.
              </span>
            </h2>

            <p className="max-w-xl text-base leading-relaxed text-ink-muted">
              I&apos;m open to engineering roles, freelance builds, and interesting
              collaborations. The fastest way to reach me is email.
            </p>

            <Reveal className="mt-2">
              <CopyEmail email={SITE.email} />
            </Reveal>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
              <MagneticButton href={`mailto:${SITE.email}`} variant="primary">
                Email Me <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
              <MagneticButton href={SITE.github} variant="secondary" external>
                <Github className="h-4 w-4" /> GitHub
              </MagneticButton>
              {SITE.linkedin && (
                <MagneticButton href={SITE.linkedin} variant="secondary" external>
                  <Linkedin className="h-4 w-4" /> LinkedIn
                </MagneticButton>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
