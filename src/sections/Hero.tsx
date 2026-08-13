"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Download, Sparkles } from "lucide-react";
import { AnimatedText } from "@/components/animations/AnimatedText";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SITE } from "@/data/site";
import { EASE } from "@/lib/motion";

const ROLES = [
  "Full Stack Developer",
  "AI / LLM Engineer",
  "Backend Engineer",
  "Automation & Infrastructure",
];

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-16"
    >
      {/* Decorative orbit rings */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-[-20%] top-1/2 hidden aspect-square w-[45vw] -translate-y-1/2 rounded-full border border-surface-border opacity-40 lg:block"
      >
        <div className="absolute inset-[12%] rounded-full border border-surface-border" />
        <div className="absolute inset-[26%] rounded-full border border-surface-border" />
        <div className="absolute inset-[40%] rounded-full border border-white/[0.04]" />
        <motion.div
          className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-accent-cyan shadow-glow-cyan"
          animate={{ rotate: 360 }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "50% 22.5vw" }}
        />
        <motion.div
          className="absolute left-1/2 top-[12%] h-2 w-2 -translate-x-1/2 rounded-full bg-accent-violet"
          animate={{ rotate: -360 }}
          transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "50% 19.8vw" }}
        />
      </div>

      <div className="mx-auto grid w-full max-w-content grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        {/* Copy */}
        <div className="flex flex-col items-start gap-6">
          <motion.span
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="inline-flex items-center gap-2 rounded-full border border-surface-border bg-white/[0.03] px-4 py-1.5 font-mono text-xs uppercase tracking-[0.25em] text-accent-violet"
          >
            <Sparkles className="h-3.5 w-3.5 text-accent-cyan" />
            {SITE.role}
          </motion.span>

          <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-ink sm:text-6xl lg:text-7xl">
            <AnimatedText as="span" text="Building intelligent systems" />{" "}
            <span className="bg-accent-gradient bg-clip-text text-transparent">
              <AnimatedText as="span" text="& digital experiences." />
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.5 }}
            className="max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg"
          >
            I&apos;m {SITE.name}, a software engineer building modern full-stack
            applications, AI-powered systems, backend infrastructure, automation,
            and developer-focused products — across the whole stack.
          </motion.p>

          {/* Rotating role chips */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="flex flex-wrap gap-2"
          >
            {ROLES.map((role) => (
              <span
                key={role}
                className="rounded-full border border-surface-border bg-white/[0.02] px-3 py-1 font-mono text-xs text-ink-faint"
              >
                {role}
              </span>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.8 }}
            className="mt-2 flex flex-wrap items-center gap-3"
          >
            <MagneticButton href="#projects" variant="primary">
              View My Work <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton href="#contact" variant="secondary">
              Let&apos;s Connect
            </MagneticButton>
            {SITE.resumeUrl && (
              <MagneticButton href={SITE.resumeUrl} variant="ghost" external>
                <Download className="h-4 w-4" /> Resume
              </MagneticButton>
            )}
          </motion.div>
        </div>

        {/* Floating code card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.4 }}
          className="relative mx-auto w-full max-w-md"
        >
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="overflow-hidden rounded-2xl border border-surface-border bg-base-800/70 shadow-card backdrop-blur-md"
          >
            <div className="flex items-center gap-2 border-b border-surface-border px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-red-400/70" />
              <span className="h-3 w-3 rounded-full bg-yellow-400/70" />
              <span className="h-3 w-3 rounded-full bg-green-400/70" />
              <span className="ml-2 font-mono text-xs text-ink-faint">engineer.ts</span>
            </div>
            <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-relaxed text-ink-muted">
              <code>
                <span className="text-accent-violet">const</span> engineer = {"{"}
                {"\n"} name: <span className="text-accent-cyan">&quot;Priyanshu Shroti&quot;</span>,
                {"\n"} focus: [
                {"\n"}   <span className="text-accent-cyan">&quot;full-stack&quot;</span>,
                {"\n"}   <span className="text-accent-cyan">&quot;ai / llm&quot;</span>,
                {"\n"}   <span className="text-accent-cyan">&quot;automation&quot;</span>,
                {"\n"} ],
                {"\n"} ships: <span className="text-accent-violet">true</span>,
                {"\n"}
                {"}"};
              </code>
            </pre>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        aria-label="Scroll to about section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-ink-faint sm:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <span className="flex h-9 w-5 items-start justify-center rounded-full border border-surface-border p-1">
          <motion.span
            className="h-1.5 w-1.5 rounded-full bg-accent-violet"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.a>
    </section>
  );
}
