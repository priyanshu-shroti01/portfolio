import FadeIn from '../components/FadeIn';
import AnimatedText from '../components/AnimatedText';
import ContactButton from '../components/ContactButton';

/*
 * Corner decorations — replaces the original 3D/lego/moon icons with
 * developer-appropriate motifs (code brackets / circuit nodes) rendered
 * as inline SVG so no external image asset is required.
 */
function BracketGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none">
      <path
        d="M70 30 C40 30 30 45 30 70 L30 90 C30 100 25 100 15 100 C25 100 30 100 30 110 L30 130 C30 155 40 170 70 170"
        stroke="url(#bracketGrad)"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M130 30 C160 30 170 45 170 70 L170 90 C170 100 175 100 185 100 C175 100 170 100 170 110 L170 130 C170 155 160 170 130 170"
        stroke="url(#bracketGrad)"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <defs>
        <linearGradient id="bracketGrad" x1="0" y1="0" x2="0" y2="200" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#646973" />
          <stop offset="1" stopColor="#BBCCD7" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function NetworkGlyph({ className }: { className?: string }) {
  const nodes = [
    [30, 40],
    [100, 20],
    [170, 55],
    [50, 110],
    [140, 130],
    [90, 175],
  ];
  const edges: [number, number][] = [
    [0, 1],
    [1, 2],
    [0, 3],
    [1, 4],
    [3, 4],
    [3, 5],
    [4, 5],
  ];

  return (
    <svg viewBox="0 0 200 200" className={className} fill="none">
      {edges.map(([a, b], i) => (
        <line
          key={i}
          x1={nodes[a][0]}
          y1={nodes[a][1]}
          x2={nodes[b][0]}
          y2={nodes[b][1]}
          stroke="url(#netGrad)"
          strokeWidth="2"
          opacity={0.6}
        />
      ))}
      {nodes.map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r={7} fill="url(#netGrad)" />
      ))}
      <defs>
        <linearGradient id="netGrad" x1="0" y1="0" x2="200" y2="200" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#646973" />
          <stop offset="1" stopColor="#BBCCD7" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative min-h-screen flex flex-col items-center justify-center px-5 sm:px-8 md:px-10 py-20 overflow-hidden"
    >
      <FadeIn
        delay={0.1}
        x={-80}
        duration={0.9}
        className="absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] w-[120px] sm:w-[160px] md:w-[210px]"
      >
        <BracketGlyph className="w-full h-auto opacity-70" />
      </FadeIn>

      <FadeIn
        delay={0.25}
        x={-80}
        duration={0.9}
        className="absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] w-[100px] sm:w-[140px] md:w-[180px]"
      >
        <NetworkGlyph className="w-full h-auto opacity-70" />
      </FadeIn>

      <FadeIn
        delay={0.15}
        x={80}
        duration={0.9}
        className="absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] w-[120px] sm:w-[160px] md:w-[210px]"
      >
        <NetworkGlyph className="w-full h-auto opacity-70" />
      </FadeIn>

      <FadeIn
        delay={0.3}
        x={80}
        duration={0.9}
        className="absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] w-[130px] sm:w-[170px] md:w-[220px]"
      >
        <BracketGlyph className="w-full h-auto opacity-70" />
      </FadeIn>

      <FadeIn delay={0} y={40}>
        <h2
          className="hero-heading font-black uppercase leading-none tracking-tight text-center"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          About me
        </h2>
      </FadeIn>

      <div className="gap-10 sm:gap-14 md:gap-16 mt-10 sm:mt-14 md:mt-16 flex flex-col items-center">
        <AnimatedText
          text="With hands-on experience building production-grade SaaS platforms, i focus on backend architecture, API integrations, and cloud deployment, i truly enjoy working with businesses that need real, reliable systems — not just something that demos well. Let's build something that actually holds up in production."
          className="text-[#D7E2EA] font-medium text-center leading-relaxed max-w-[560px] text-[clamp(1rem,2vw,1.35rem)]"
        />
      </div>

      <div className="mt-16 sm:mt-20 md:mt-24">
        <FadeIn delay={0.2} y={20}>
          <ContactButton />
        </FadeIn>
      </div>
    </section>
  );
}
