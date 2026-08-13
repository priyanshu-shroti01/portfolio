"use client";

import { Fragment } from "react";
import { motion, type Variants } from "framer-motion";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

const container: Variants = {
  hidden: {},
  visible: (stagger: number) => ({
    transition: { staggerChildren: stagger },
  }),
};

const word: Variants = {
  hidden: { opacity: 0, y: "0.35em" },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE },
  },
};

type AnimatedTextProps = {
  text: string;
  className?: string;
  stagger?: number;
  as?: "h1" | "h2" | "p" | "span";
};

/**
 * Word-by-word reveal. Words are inline-block so they animate independently,
 * with plain whitespace between them so the line wraps naturally (no clipping,
 * no layout gaps). The full string is exposed via aria-label for a11y/SEO.
 */
export function AnimatedText({
  text,
  className,
  stagger = 0.06,
  as = "span",
}: AnimatedTextProps) {
  const words = text.split(" ");
  const MotionTag = motion[as];

  return (
    <MotionTag
      className={cn("inline", className)}
      variants={container}
      custom={stagger}
      initial="hidden"
      animate="visible"
      aria-label={text}
    >
      {words.map((w, i) => (
        <Fragment key={`${w}-${i}`}>
          <motion.span variants={word} className="inline-block" aria-hidden>
            {w}
          </motion.span>
          {i < words.length - 1 ? " " : ""}
        </Fragment>
      ))}
    </MotionTag>
  );
}
