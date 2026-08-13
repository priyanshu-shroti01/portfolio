"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Global motion configuration. `reducedMotion="user"` makes Framer Motion
 * honour the OS-level prefers-reduced-motion setting across every animation
 * in the app without per-component checks.
 */
export function Providers({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
