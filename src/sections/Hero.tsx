import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { HeroSceneMount } from "@/components/hero/HeroSceneMount";
import { ExternalLink } from "@/components/ui";
import { ROLE_MAILTO } from "@/data/site";

const PROOF = [
  { label: "shrotihost.in", href: "https://shrotihost.in" },
  { label: "AI team page", href: "https://agents.shrotihost.in/team" },
  { label: "video-studio", href: "https://github.com/priyanshu-shroti01/video-studio" },
  { label: "voice-agent", href: "https://github.com/priyanshu-shroti01/voice-agent" },
  { label: "Module store", href: "https://shrotihost.in/store" },
];

function PathCard({
  label,
  title,
  short,
  long,
  children,
}: {
  label: string;
  title: string;
  short: string;
  long: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col rounded-lg border border-line bg-surface p-4 sm:p-5">
      <p className="eyebrow text-accent-ink">{label}</p>
      <h2 className="mt-1.5 font-display text-xl font-semibold tracking-tight">{title}</h2>
      <p className="mt-1.5 text-[0.95rem] leading-relaxed text-ink-2">
        <span className="sm:hidden">{short}</span>
        <span className="hidden sm:inline">{long}</span>
      </p>
      <div className="mt-4 flex flex-wrap gap-2 sm:mt-auto sm:pt-4">{children}</div>
    </div>
  );
}

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden border-b border-line">
      <div className="absolute inset-y-0 right-[-14rem] hidden w-[60%] lg:block xl:right-[-8rem]">
        <HeroSceneMount />
      </div>

      <div className="page-x relative pb-10 pt-6 sm:pb-16 sm:pt-16 lg:pb-20 lg:pt-24">
        <p className="eyebrow">Full-stack and backend engineer · India</p>
        <h1
          id="hero-title"
          className="mt-3 max-w-[17ch] font-display text-[clamp(2.15rem,6.2vw,4.4rem)] font-bold leading-[1.02] tracking-[-0.025em] sm:mt-5"
        >
          I build production systems end to end, and I run them.
        </h1>
        <p className="mt-4 max-w-[60ch] text-[1.05rem] leading-relaxed text-ink-2 sm:mt-6 sm:text-lg">
          Web apps, backend services, payments and billing, the Linux servers underneath, and AI agents that use real
          tools while a person approves the steps that matter.
        </p>

        <div className="mt-6 grid max-w-3xl gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-4">
          <PathCard
            label="For employers"
            title="Hiring an engineer?"
            short="I'm looking for a full-time full-stack, backend or applied-AI role."
            long="I'm looking for a full-time full-stack, backend or applied-AI engineering role. Start with the work: every project has its own page, and the case studies show how I debug."
          >
            <Link href="/work" className="btn-primary">
              See my work <ArrowRight aria-hidden className="h-4 w-4" />
            </Link>
            <a href={ROLE_MAILTO} className="btn-secondary">
              Email me
            </a>
          </PathCard>
          <PathCard
            label="For clients"
            title="Need something built?"
            short="Websites, web apps, integrations and AI agents for your business."
            long="I take freelance projects: websites and web apps, WHMCS and WordPress modules, payment and WhatsApp integrations, automation and AI agents."
          >
            <Link href="/clients#start" className="btn-primary">
              Start a project <ArrowRight aria-hidden className="h-4 w-4" />
            </Link>
            <Link href="/clients" className="btn-secondary">
              What I build
            </Link>
          </PathCard>
        </div>

        <div className="mt-8 max-w-3xl sm:mt-12">
          <p className="eyebrow">Live and public, check for yourself</p>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 font-mono text-sm">
            {PROOF.map((p) => (
              <li key={p.href}>
                <ExternalLink href={p.href}>{p.label}</ExternalLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
