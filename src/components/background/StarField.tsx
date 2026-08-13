"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

type Star = {
  x: number;
  y: number;
  z: number; // depth 0..1 — drives size, brightness and parallax
  r: number;
  tw: number; // twinkle phase
};

/**
 * Lightweight canvas star field. Chosen over WebGL/three.js deliberately:
 * it renders thousands of points at 60fps with a tiny footprint, degrades
 * gracefully, and honours prefers-reduced-motion. Density scales down on
 * small screens; when reduced motion is set it paints a single static frame.
 */
export function StarField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let stars: Star[] = [];
    let raf = 0;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    const build = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const area = width * height;
      const isSmall = width < 768;
      const density = isSmall ? 0.00016 : 0.00028;
      const count = Math.min(Math.floor(area * density), isSmall ? 130 : 320);

      stars = Array.from({ length: count }, () => {
        const z = Math.random();
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          z,
          r: z * 1.4 + 0.25,
          tw: Math.random() * Math.PI * 2,
        };
      });
    };

    const paint = (t: number) => {
      ctx.clearRect(0, 0, width, height);

      // ease pointer toward target for smooth parallax
      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;

      for (const s of stars) {
        const parY = (t * 0.006 * (0.2 + s.z)) % (height + 20);
        const px = s.x + pointer.x * s.z * 22;
        const py = (s.y + parY) % (height + 20) + pointer.y * s.z * 22;
        const twinkle = 0.55 + Math.sin(s.tw + t * 0.0016) * 0.45;

        ctx.beginPath();
        ctx.arc(px, py, s.r, 0, Math.PI * 2);
        // cool white → faint violet tint on nearer stars
        const alpha = (0.35 + s.z * 0.6) * twinkle;
        ctx.fillStyle = `rgba(${196 + s.z * 40}, ${200 + s.z * 30}, 255, ${alpha})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(paint);
    };

    const paintStatic = () => {
      ctx.clearRect(0, 0, width, height);
      for (const s of stars) {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(210, 214, 255, ${0.3 + s.z * 0.5})`;
        ctx.fill();
      }
    };

    const onPointer = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onResize = () => {
      build();
      if (reduced) paintStatic();
    };

    build();

    if (reduced) {
      paintStatic();
    } else {
      raf = requestAnimationFrame(paint);
      window.addEventListener("pointermove", onPointer, { passive: true });
    }
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointer);
    };
  }, [reduced]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full"
    />
  );
}
