/**
 * Decorative inline-SVG art for the Luna Studio concept.
 * Every component here is purely decorative and rendered with aria-hidden.
 */

/** Crescent-in-ring mark used in the wordmark and footer. */
export function CrescentMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <circle
        cx="16"
        cy="16"
        r="14.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.4"
      />
      <path
        d="M 16 5 A 11 11 0 0 1 16 27 A 7 11 0 0 0 16 5 Z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Builds a moon-phase path: right semicircle + inner elliptical return arc. */
function phasePath(
  cx: number,
  cy: number,
  r: number,
  k: number,
  sweep: 0 | 1
): string {
  return `M ${cx} ${cy - r} A ${r} ${r} 0 0 1 ${cx} ${cy + r} A ${k} ${r} 0 0 ${sweep} ${cx} ${cy - r} Z`;
}

/** A delicate row of five moon phases: new → crescent → half → gibbous → full. */
export function MoonPhases({ className }: { className?: string }) {
  const cy = 14;
  const r = 9;
  const xs = [14, 66, 118, 170, 222];
  return (
    <svg viewBox="0 0 236 28" className={className} aria-hidden="true">
      {xs.map((cx) => (
        <circle
          key={cx}
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.45"
        />
      ))}
      <path d={phasePath(xs[1], cy, r, 5, 0)} fill="currentColor" />
      <path
        d={`M ${xs[2]} ${cy - r} A ${r} ${r} 0 0 1 ${xs[2]} ${cy + r} L ${xs[2]} ${cy - r} Z`}
        fill="currentColor"
      />
      <path d={phasePath(xs[3], cy, r, 5, 1)} fill="currentColor" />
      <circle cx={xs[4]} cy={cy} r={r} fill="currentColor" />
    </svg>
  );
}

/** Large hero moon: soft radial glow, concentric hairline orbits, a crescent. */
export function HeroMoon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 520 520" fill="none" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="luna-hero-glow" cx="50%" cy="44%" r="58%">
          <stop offset="0%" stopColor="#f4d5cd" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#efc9c4" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#efc9c4" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="260" cy="260" r="212" fill="url(#luna-hero-glow)" />
      <circle cx="260" cy="260" r="168" stroke="#c98b93" strokeOpacity="0.4" />
      <circle cx="260" cy="260" r="212" stroke="#c98b93" strokeOpacity="0.25" />
      <circle cx="260" cy="260" r="252" stroke="#33222e" strokeOpacity="0.12" />
      <path
        d="M 366 96 A 24 24 0 0 1 366 144 A 15 24 0 0 0 366 96 Z"
        fill="#b1596b"
        fillOpacity="0.8"
      />
      <circle cx="118" cy="150" r="2.5" fill="#33222e" fillOpacity="0.3" />
      <circle cx="92" cy="330" r="2" fill="#b1596b" fillOpacity="0.5" />
      <circle cx="420" cy="252" r="2" fill="#33222e" fillOpacity="0.25" />
      <circle cx="330" cy="428" r="2.5" fill="#b1596b" fillOpacity="0.45" />
    </svg>
  );
}

/** Hairline rule with a small crescent at its center, used under headings. */
export function Ornament({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 12" className={className} aria-hidden="true">
      <line
        x1="0"
        y1="6"
        x2="46"
        y2="6"
        stroke="currentColor"
        strokeOpacity="0.4"
        strokeWidth="1"
      />
      <path d="M 60 1 A 5 5 0 0 1 60 11 A 3 5 0 0 0 60 1 Z" fill="currentColor" />
      <line
        x1="74"
        y1="6"
        x2="120"
        y2="6"
        stroke="currentColor"
        strokeOpacity="0.4"
        strokeWidth="1"
      />
    </svg>
  );
}

/** Concentric rising arcs used inside gallery tiles. */
export function TileArcs({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      preserveAspectRatio="xMidYMax slice"
      className={className}
      aria-hidden="true"
    >
      <circle cx="100" cy="238" r="150" stroke="currentColor" strokeOpacity="0.3" />
      <circle cx="100" cy="238" r="118" stroke="currentColor" strokeOpacity="0.24" />
      <circle cx="100" cy="238" r="88" stroke="currentColor" strokeOpacity="0.18" />
    </svg>
  );
}
