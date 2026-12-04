"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

// three.js ships in its own chunk, requested only when the scene is allowed.
const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

/**
 * Mounts the 3D scene only on wide screens, only when the visitor hasn't asked
 * for reduced motion, and only once the browser is idle after load. It stops
 * rendering while the hero is off screen.
 */
export function HeroSceneMount() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(true);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 1024px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let idleId: number | undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const update = () => {
      const allowed = wide.matches && !reduced.matches;
      if (!allowed) {
        setEnabled(false);
        return;
      }
      const start = () => setEnabled(true);
      if ("requestIdleCallback" in window) {
        idleId = window.requestIdleCallback(start, { timeout: 2500 });
      } else {
        timer = setTimeout(start, 1200);
      }
    };

    update();
    wide.addEventListener("change", update);
    reduced.addEventListener("change", update);
    return () => {
      wide.removeEventListener("change", update);
      reduced.removeEventListener("change", update);
      if (idleId !== undefined) window.cancelIdleCallback(idleId);
      if (timer) clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} aria-hidden className="pointer-events-none absolute inset-0">
      {enabled && <HeroScene running={visible} />}
    </div>
  );
}
