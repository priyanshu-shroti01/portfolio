"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { SITE } from "@/data/site";

/**
 * Brief premium intro overlay — the monogram draws in, then the curtain
 * lifts. Kept under ~1.1s and skipped entirely under reduced motion so it
 * never gets in the way.
 */
export function IntroLoader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = window.setTimeout(() => setDone(true), reduced ? 0 : 1050);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="intro"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-base-900"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center gap-4"
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-surface-border bg-white/[0.03] font-display text-2xl font-bold text-gradient">
              {SITE.monogram}
            </span>
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className="h-px w-24 origin-left bg-accent-gradient"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
