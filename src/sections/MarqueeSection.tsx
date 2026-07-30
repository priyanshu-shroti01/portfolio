import { useEffect, useRef, useState } from 'react';

/*
 * Placeholder marquee tiles — no real project screenshots supplied yet.
 * Swap each entry's `label` tile for an <img src="..."> of the real
 * artifact (dashboard screenshots, admin panels, terminal/deploy shots)
 * once Priyanshu provides them. Keeping these as styled placeholders
 * rather than borrowed stock imagery per the build brief.
 */
const TILES = [
  { label: 'taskflow.dashboard', category: 'SaaS Product' },
  { label: 'taskflow.kanban', category: 'SaaS Product' },
  { label: 'taskflow.auth', category: 'SaaS Product' },
  { label: 'shrotihost.panel', category: 'Hosting Platform' },
  { label: 'shrotihost.whmcs', category: 'Hosting Platform' },
  { label: 'shrotihost.uptime', category: 'Hosting Platform' },
  { label: 'codemarket.dashboard', category: 'Licensing' },
  { label: 'codemarket.delivery', category: 'Licensing' },
  { label: 'licensing.admin', category: 'SaaS Backend' },
  { label: 'licensing.api-docs', category: 'SaaS Backend' },
  { label: 'licensing.activation', category: 'SaaS Backend' },
  { label: 'whmcs.whatsapp-module', category: 'Automation' },
  { label: 'whmcs.expiry-notify', category: 'Automation' },
  { label: 'whmcs.social-proof', category: 'Automation' },
  { label: 'wp.whatsapp-plugin', category: 'Automation' },
  { label: 'deploy.pm2', category: 'Infrastructure' },
  { label: 'deploy.cron', category: 'Infrastructure' },
  { label: 'deploy.vps-terminal', category: 'Infrastructure' },
  { label: 'deploy.nginx-config', category: 'Infrastructure' },
  { label: 'postman.api-tests', category: 'API' },
];

const HALF = Math.ceil(TILES.length / 2);
const ROW_1 = TILES.slice(0, HALF);
const ROW_2 = TILES.slice(HALF);

function Tile({ label, category }: { label: string; category: string }) {
  return (
    <div className="shrink-0 w-[420px] h-[270px] rounded-2xl border border-[#D7E2EA]/20 bg-[#111111] flex flex-col items-center justify-center gap-2">
      <span className="text-[#D7E2EA]/70 font-mono text-lg">{label}</span>
      <span className="text-[#D7E2EA]/30 font-mono text-xs uppercase tracking-widest">
        {category}
      </span>
    </div>
  );
}

function Row({
  tiles,
  offset,
  direction,
}: {
  tiles: typeof TILES;
  offset: number;
  direction: 1 | -1;
}) {
  const tripled = [...tiles, ...tiles, ...tiles];
  const translate = direction === 1 ? offset - 200 : -(offset - 200);

  return (
    <div
      className="flex gap-3"
      style={{
        transform: `translateX(${translate}px)`,
        willChange: 'transform',
      }}
    >
      {tripled.map((tile, i) => (
        <Tile key={`${tile.label}-${i}`} label={tile.label} category={tile.category} />
      ))}
    </div>
  );
}

export default function MarqueeSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const sectionTop = el.getBoundingClientRect().top + window.scrollY;
      const value = (window.scrollY - sectionTop + window.innerHeight) * 0.3;
      setOffset(value);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#0C0C0C] pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden"
    >
      <div className="flex flex-col gap-3">
        <Row tiles={ROW_1} offset={offset} direction={1} />
        <Row tiles={ROW_2} offset={offset} direction={-1} />
      </div>
    </section>
  );
}
