"use client";

import { useId } from "react";

/** Film-grain texture overlay built from an SVG turbulence filter. Decorative only. */
export function Grain({
  className = "",
  opacity = 0.05,
}: {
  className?: string;
  opacity?: number;
}) {
  const id = useId();
  const filterId = `grain-${id.replace(/[^a-zA-Z0-9-]/g, "")}`;
  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      focusable="false"
    >
      <filter id={filterId}>
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.9"
          numOctaves="2"
          stitchTiles="stitch"
        />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter={`url(#${filterId})`} opacity={opacity} />
    </svg>
  );
}

/** CSS/SVG-art panel suggesting the hearth: arch frame, layered firelight, split logs. */
export function FirelightPanel() {
  const id = useId();
  const gid = (name: string) => `${name}-${id.replace(/[^a-zA-Z0-9-]/g, "")}`;
  return (
    <div className="relative mx-auto w-full max-w-[420px]">
      <div
        aria-hidden="true"
        className="relative aspect-[4/5] overflow-hidden rounded-b-2xl rounded-t-[240px] border border-[#f5efe6]/10"
        style={{
          background: "linear-gradient(180deg, #0c0806 0%, #140d09 55%, #1d120a 100%)",
        }}
      >
        {/* soft heat bloom */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(70% 55% at 50% 92%, rgba(255,158,74,0.42) 0%, rgba(214,101,42,0.2) 42%, rgba(23,18,16,0) 75%)",
          }}
        />
        {/* intense ember core */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(34% 22% at 50% 97%, rgba(255,205,140,0.5) 0%, rgba(240,130,55,0.25) 55%, rgba(23,18,16,0) 100%)",
          }}
        />
        {/* faint vertical wood-grain */}
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            background:
              "repeating-linear-gradient(90deg, #f5efe6 0px, #f5efe6 1px, transparent 1px, transparent 9px)",
          }}
        />
        {/* stylized flames */}
        <svg
          viewBox="0 0 300 380"
          className="absolute inset-x-0 bottom-0 h-auto w-full"
          preserveAspectRatio="xMidYMax meet"
          focusable="false"
        >
          <defs>
            <linearGradient id={gid("flameA")} x1="0.5" y1="0" x2="0.5" y2="1">
              <stop offset="0%" stopColor="#f2a35c" stopOpacity="0" />
              <stop offset="35%" stopColor="#e8763a" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#ffcf8f" stopOpacity="0.95" />
            </linearGradient>
            <linearGradient id={gid("flameB")} x1="0.5" y1="0" x2="0.5" y2="1">
              <stop offset="0%" stopColor="#ffe9c4" stopOpacity="0" />
              <stop offset="55%" stopColor="#ffce8a" stopOpacity="0.75" />
              <stop offset="100%" stopColor="#fff3da" stopOpacity="1" />
            </linearGradient>
          </defs>
          <path
            d="M150 118 C186 178 218 208 210 262 C204 306 178 332 150 340 C122 332 96 306 90 262 C82 208 114 178 150 118 Z"
            fill={`url(#${gid("flameA")})`}
          />
          <path
            d="M150 196 C170 228 186 246 182 276 C178 302 164 318 150 324 C136 318 122 302 118 276 C114 246 130 228 150 196 Z"
            fill={`url(#${gid("flameB")})`}
          />
          {/* split post-oak logs */}
          <g>
            <rect x="52" y="330" width="196" height="22" rx="11" fill="#241408" />
            <rect x="52" y="330" width="196" height="22" rx="11" fill="none" stroke="#3a2210" strokeWidth="2" />
            <rect x="84" y="348" width="132" height="20" rx="10" fill="#1b0e05" />
            <circle cx="74" cy="341" r="6" fill="#3f2410" />
            <circle cx="226" cy="341" r="6" fill="#3f2410" />
          </g>
          {/* drifting embers */}
          <g fill="#f2a35c">
            <circle cx="120" cy="150" r="2" opacity="0.7" />
            <circle cx="182" cy="120" r="1.6" opacity="0.5" />
            <circle cx="160" cy="86" r="1.3" opacity="0.35" />
            <circle cx="102" cy="104" r="1.4" opacity="0.4" />
            <circle cx="204" cy="170" r="1.8" opacity="0.55" />
          </g>
        </svg>
        {/* inner hairline arch */}
        <div className="absolute inset-3 rounded-b-xl rounded-t-[220px] border border-[#f5efe6]/10" />
        <Grain opacity={0.06} />
      </div>
      <p className="mt-4 flex items-baseline justify-between border-t border-[#f5efe6]/10 pt-3 text-xs text-[#a89a88]">
        <span className="uppercase tracking-[0.22em]">The Hearth</span>
        <span className="[font-family:var(--font-fraunces),Georgia,serif] italic text-sm text-[#cfc4b4]">
          nine feet of post-oak fire
        </span>
      </p>
    </div>
  );
}

/** Stylized inline-SVG neighborhood map placeholder. */
export function MapPanel() {
  return (
    <figure className="overflow-hidden rounded-2xl border border-[#f5efe6]/10 bg-[#120d0a]">
      <svg
        viewBox="0 0 440 330"
        role="img"
        aria-label="Stylized map placeholder showing Ember & Oak at 214 Cedar Row in South Austin"
        className="block h-auto w-full"
        focusable="false"
      >
        <rect width="440" height="330" fill="#14100c" />
        {/* river */}
        <path
          d="M-10 66 C 90 40, 180 84, 260 70 C 340 56, 400 32, 450 44 L 450 -10 L -10 -10 Z"
          fill="#1f2731"
          opacity="0.9"
        />
        <path
          d="M-10 66 C 90 40, 180 84, 260 70 C 340 56, 400 32, 450 44"
          fill="none"
          stroke="#3a4757"
          strokeWidth="1.5"
        />
        <text x="24" y="34" fill="#8fa0b4" fontSize="9" letterSpacing="3" fontStyle="italic">
          COLORADO RIVER
        </text>
        {/* street grid */}
        <g stroke="#f5efe6" strokeOpacity="0.14" strokeWidth="2">
          <line x1="70" y1="60" x2="52" y2="330" />
          <line x1="180" y1="78" x2="170" y2="330" />
          <line x1="300" y1="68" x2="308" y2="330" />
          <line x1="392" y1="52" x2="404" y2="330" />
          <line x1="-10" y1="140" x2="450" y2="126" />
          <line x1="-10" y1="272" x2="450" y2="260" />
        </g>
        {/* cedar row - featured street */}
        <line
          x1="-10"
          y1="208"
          x2="450"
          y2="194"
          stroke="#e8763a"
          strokeOpacity="0.55"
          strokeWidth="3"
        />
        <g fill="#a89a88" fontSize="9" letterSpacing="2.5">
          <text x="86" y="122" transform="rotate(-2 86 122)">BARTON SPRINGS RD</text>
          <text x="252" y="240" transform="rotate(-2 252 240)" fill="#f2a35c">CEDAR ROW</text>
          <text x="188" y="310" transform="rotate(-88 188 310)">S LAMAR</text>
          <text x="316" y="322" transform="rotate(-88 316 322)">S 1ST ST</text>
        </g>
        {/* park block */}
        <rect x="330" y="140" width="52" height="46" rx="6" fill="#1d241a" />
        <text x="336" y="166" fill="#6f7d66" fontSize="8" letterSpacing="1.5">PARK</text>
        {/* location pin */}
        <circle cx="214" cy="201" r="26" fill="#e8763a" opacity="0.12" />
        <circle cx="214" cy="201" r="13" fill="none" stroke="#e8763a" strokeOpacity="0.5" strokeWidth="1.5" />
        <circle cx="214" cy="201" r="6" fill="#e8763a" />
        <circle cx="214" cy="201" r="2.2" fill="#fff3da" />
        <text x="232" y="188" fill="#f5efe6" fontSize="11" letterSpacing="1">
          Ember &amp; Oak
        </text>
        <text x="232" y="202" fill="#a89a88" fontSize="9" letterSpacing="1">
          214 Cedar Row
        </text>
        {/* compass */}
        <g transform="translate(404 296)">
          <circle r="14" fill="none" stroke="#f5efe6" strokeOpacity="0.2" />
          <path d="M0 -8 L3 4 L0 1.5 L-3 4 Z" fill="#e8763a" />
          <text x="-3.5" y="-16" fill="#a89a88" fontSize="9">N</text>
        </g>
      </svg>
      <figcaption className="border-t border-[#f5efe6]/10 px-5 py-3 text-xs text-[#a89a88]">
        Illustrative map — a live site would embed an interactive map with directions.
      </figcaption>
    </figure>
  );
}
