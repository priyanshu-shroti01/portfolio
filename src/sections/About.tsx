"use client";

import { Boxes, Cpu, GitBranch, Rocket } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { staggerContainer, fadeUp } from "@/lib/motion";
import { motion } from "framer-motion";

const FOCUS = [
  {
    icon: Boxes,
    title: "Across the stack",
    body: "Interfaces, APIs, and data models — built to work together, not just in isolation.",
  },
  {
    icon: Cpu,
    title: "AI & LLM systems",
    body: "Bringing language models into products with retrieval, tool use, and automation.",
  },
  {
    icon: GitBranch,
    title: "Infrastructure & DevOps",
    body: "Hosting, deployment, and the server-side plumbing that keeps systems reliable.",
  },
  {
    icon: Rocket,
    title: "Product-minded",
    body: "Shipping real, usable software — from developer tooling to full applications.",
  },
];

export function About() {
  return (
    <section id="about" className="scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <SectionHeading
          eyebrow="About"
          title="A software engineer who ships across the stack."
          align="left"
        />

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div className="flex flex-col gap-6">
            <Reveal>
              <p className="text-lg leading-relaxed text-ink">
                I&apos;m Priyanshu Shroti — a software engineer focused on building
                reliable products across the stack, from polished interfaces and
                APIs to automation, infrastructure, and AI-powered systems.
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="leading-relaxed text-ink-muted">
                My work spans full-stack engineering, LLM applications, backend
                services, and the hosting and infrastructure that runs them. I&apos;m
                comfortable moving between a React frontend, a Node or Python
                backend, a database schema, and a Linux server — and I like the
                automation and developer tooling that ties all of it together.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="leading-relaxed text-ink-muted">
                I care about systems that hold up in production: clear
                architecture, sensible abstractions, and code that other people
                can pick up and extend.
              </p>
            </Reveal>
          </div>

          <motion.div
            variants={staggerContainer(0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2"
          >
            {FOCUS.map((item) => (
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
                <p className="text-sm leading-relaxed text-ink-muted">{item.body}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
