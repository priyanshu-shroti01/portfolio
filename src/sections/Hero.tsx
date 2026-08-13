"use client";

import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Download, Sparkles } from "lucide-react";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { AnimatedText } from "@/components/animations/AnimatedText";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SITE } from "@/data/site";
import { EASE } from "@/lib/motion";

// Loaded lazily and only mounted on desktop without reduced motion, so the
// three.js chunk never ships to phones or motion-sensitive visitors.
const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
});

const ROLES = [
  "Full Stack Developer",
  "AI / LLM Engineer",
  "Backend Engineer",
  "Automation & Infrastructure",
];

export function Hero() {
  const [enable3d, setEnable3d] = useState(false);

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 1024px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnable3d(wide.matches && !reduced.matches);
    update();
    wide.addEventListener("change", update);
    reduced.addEventListener("change", update);
    return () => {
      wide.removeEventListener("change", update);
      reduced.removeEventListener("change", update);
    };
  }, []);

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-16"
    >
      {/* 3D scene (desktop, motion allowed) */}
      {enable3d && (
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <HeroScene />
        </div>
      )}

      {/* CSS orbit fallback when 3D is off */}
      {!enable3d && (
        <div
          aria-hidden
          className="pointer-events-none absolute right-[-20%] top-1/2 hidden aspect-square w-[45vw] -translate-y-1/2 rounded-full border border-surface-border opacity-40 lg:block"
        >
          <div className="absolute inset-[12%] rounded-full border border-surface-border" />
          <div className="absolute inset-[26%] rounded-full border border-surface-border" />
          <div className="absolute inset-[40%] rounded-full border border-white/[0.04]" />
        </div>
      )}

      <div className="relative mx-auto grid w-full max-w-content grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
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

          <h1 className="font-display text-[clamp(2.4rem,6.4vw,4.1rem)] font-bold leading-[1.06] tracking-tight text-ink">
            <AnimatedText as="span" text="Building intelligent systems," />{" "}
            <span className="bg-accent-gradient bg-clip-text text-transparent">
              <AnimatedText as="span" text="modern websites," />
            </span>{" "}
            <AnimatedText as="span" text="and digital experiences." />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.5 }}
            className="max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg"
          >
            I&apos;m {SITE.name} — a software engineer focused on full-stack
            development, AI-powered systems, automation, backend engineering, and
            high-quality web experiences.
          </motion.p>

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
            className="mt-2 flex flex-col gap-4"
          >
            <div className="flex flex-wrap items-center gap-3">
              <MagneticButton href="#work" variant="primary">
                View My Work <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
              <MagneticButton href="#contact" variant="secondary">
                Work With Me
              </MagneticButton>
              {SITE.resumeUrl && (
                <MagneticButton href={SITE.resumeUrl} variant="ghost" external>
                  <Download className="h-4 w-4" /> Resume
                </MagneticButton>
              )}
            </div>
            <a
              href="#contact"
              className="group inline-flex w-fit items-center gap-1.5 text-sm text-ink-faint transition-colors hover:text-accent-cyan"
            >
              Need a website for your business? Let&apos;s talk
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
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
                {"\n"} builds: [
                {"\n"}   <span className="text-accent-cyan">&quot;web apps&quot;</span>,
                {"\n"}   <span className="text-accent-cyan">&quot;ai systems&quot;</span>,
                {"\n"}   <span className="text-accent-cyan">&quot;business sites&quot;</span>,
                {"\n"} ],
                {"\n"} ships: <span className="text-accent-violet">true</span>,
                {"\n"}
                {"}"};
              </code>
            </pre>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue — deliberately quiet */}
      <motion.a
        href="#build"
        aria-label="Scroll to next section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="group absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 sm:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink-faint transition-colors group-hover:text-ink-muted">
          Scroll
        </span>
        <span className="h-10 w-px bg-gradient-to-b from-accent-violet/70 to-transparent" />
      </motion.a>
    </section>
  );
}
