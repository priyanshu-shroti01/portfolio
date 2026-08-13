"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";
import { ContactForm } from "@/components/forms/ContactForm";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { SITE } from "@/data/site";
import { EASE } from "@/lib/motion";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="relative overflow-hidden rounded-4xl border border-surface-border bg-white/[0.02] px-6 py-14 sm:px-12 sm:py-16"
        >
          {/* glow accents */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/4 top-0 h-64 w-[60%] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(124,92,255,0.2),transparent_65%)] blur-3xl"
          />

          <div className="relative grid grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            {/* Left — pitch */}
            <div className="flex flex-col items-start gap-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-surface-border bg-white/[0.03] px-4 py-1.5 font-mono text-xs uppercase tracking-[0.25em] text-accent-violet">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-cyan" />
                Contact
              </span>

              <h2 className="font-display text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">
                Have a project{" "}
                <span className="bg-accent-gradient bg-clip-text text-transparent">
                  in mind?
                </span>
              </h2>

              <p className="max-w-md text-base leading-relaxed text-ink-muted">
                Whether you need a business website, a web application, or an
                AI-powered product — let&apos;s build it. Tell me a little about the
                project and I&apos;ll reply personally.
              </p>

              <div className="flex flex-col gap-4">
                <CopyEmail email={SITE.email} />
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${SITE.email}`}
                    className="inline-flex items-center gap-2 rounded-full border border-surface-border bg-white/[0.03] px-4 py-2 text-sm text-ink transition-colors hover:border-accent-violet/60 hover:bg-white/[0.06]"
                  >
                    <Mail className="h-4 w-4" /> Email Me
                  </a>
                  <a
                    href={SITE.github}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2 rounded-full border border-surface-border bg-white/[0.03] px-4 py-2 text-sm text-ink transition-colors hover:border-accent-violet/60 hover:bg-white/[0.06]"
                  >
                    <Github className="h-4 w-4" /> GitHub
                  </a>
                  {SITE.linkedin && (
                    <a
                      href={SITE.linkedin}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-2 rounded-full border border-surface-border bg-white/[0.03] px-4 py-2 text-sm text-ink transition-colors hover:border-accent-violet/60 hover:bg-white/[0.06]"
                    >
                      <Linkedin className="h-4 w-4" /> LinkedIn
                    </a>
                  )}
                </div>
              </div>

              <p className="mt-2 text-sm leading-relaxed text-ink-faint">
                Open to engineering roles, freelance builds, and long-term
                collaborations — US, UK, Canada, UAE, Australia, Europe and
                worldwide, fully remote.
              </p>
            </div>

            {/* Right — enquiry form */}
            <div className="rounded-3xl border border-surface-border bg-base-900/40 p-6 sm:p-8">
              <ContactForm />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
