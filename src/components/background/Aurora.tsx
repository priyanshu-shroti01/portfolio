/**
 * Static cosmic gradient layer behind the star field. Pure CSS — no JS, no
 * paint cost after first render. Provides the deep-space nebula glow and a
 * faint perspective grid that anchors the "digital universe" feeling.
 */
export function Aurora() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-20 overflow-hidden bg-base">
      {/* nebula glows */}
      <div className="absolute left-1/2 top-[-10%] h-[60vh] w-[80vw] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,_rgba(124,92,255,0.22),_transparent_65%)] blur-3xl" />
      <div className="absolute right-[-10%] top-[20%] h-[45vh] w-[45vw] rounded-full bg-[radial-gradient(circle,_rgba(34,211,238,0.14),_transparent_65%)] blur-3xl" />
      <div className="absolute bottom-[-15%] left-[-5%] h-[50vh] w-[50vw] rounded-full bg-[radial-gradient(circle,_rgba(79,124,255,0.15),_transparent_65%)] blur-3xl" />

      {/* faint perspective grid */}
      <div
        className="absolute inset-x-0 bottom-0 h-[45vh] opacity-[0.14]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(124,92,255,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(124,92,255,0.4) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage:
            "linear-gradient(to top, black, transparent), radial-gradient(ellipse at bottom, black 30%, transparent 75%)",
          WebkitMaskImage:
            "linear-gradient(to top, black, transparent), radial-gradient(ellipse at bottom, black 30%, transparent 75%)",
          maskComposite: "intersect",
          WebkitMaskComposite: "source-in",
          transform: "perspective(400px) rotateX(60deg)",
          transformOrigin: "bottom",
        }}
      />

      {/* vignette to keep text legible */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_45%,_rgba(5,6,15,0.85)_100%)]" />
    </div>
  );
}
