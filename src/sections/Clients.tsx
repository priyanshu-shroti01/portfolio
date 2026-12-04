import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { SectionHead } from "@/components/ui";
import { PROCESS, SERVICES } from "@/data/clients";
import { CONCEPTS } from "@/data/concepts";
import { SITE } from "@/data/site";

const REAL_PROOF = [
  { href: "#build-shroti-host", label: "Shroti Host", detail: "website, client area, payments and licensing" },
  { href: "#build-whmcs-modules", label: "WHMCS modules", detail: "five modules sold to other hosting companies" },
  { href: "#build-ops-console", label: "AI operations console", detail: "agents with real tools and approval gates" },
  { href: "#build-video-studio", label: "Video Studio", detail: "a full product, from brief to published video" },
];

export function Clients() {
  return (
    <section aria-labelledby="clients-title" id="clients" className="py-16 sm:py-24">
      <div className="page-x">
        <SectionHead id="clients-title" index="03" label="For clients" title="Need something built? I take freelance projects.">
          <p>
            I build for clients the way I build for my own business: scoped in writing, tested before launch and
            supported after it. You work with me directly, from the first call to the launch.
          </p>
        </SectionHead>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#start" className="btn-primary">
            Start a project <ArrowRight aria-hidden className="h-4 w-4" />
          </a>
          <a href={`mailto:${SITE.email}?subject=${encodeURIComponent("Project enquiry")}`} className="btn-secondary">
            Email {SITE.email}
          </a>
        </div>

        {/* What I build */}
        <div className="mt-16">
          <h3 className="font-display text-2xl font-semibold tracking-tight">What I build</h3>
          <ul className="mt-6 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s) => (
              <li key={s.title} className="flex flex-col bg-surface p-6">
                <h4 className="font-semibold">{s.title}</h4>
                <p className="mt-2 leading-relaxed text-ink-2">{s.body}</p>
                <p className="mt-4 pt-1 font-mono text-xs leading-relaxed text-ink-3 sm:mt-auto">
                  <span className="text-accent-ink">Proof:</span> {s.proof}
                </p>
              </li>
            ))}
            <li className="flex flex-col justify-between gap-4 bg-surface p-6">
              <p className="leading-relaxed text-ink-2">
                Something else? If it runs on the web or on a Linux server, tell me what you need.
              </p>
              <a href="#start" className="link w-fit text-sm font-medium">
                Describe your project
              </a>
            </li>
          </ul>
        </div>

        {/* How a project runs */}
        <div className="mt-16">
          <h3 className="font-display text-2xl font-semibold tracking-tight">How a project runs</h3>
          <ol className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
            {PROCESS.map((p, i) => (
              <li key={p.step} className="border-t-2 border-line pt-4 first:border-accent">
                <p className="font-mono text-xs text-accent-ink">{String(i + 1).padStart(2, "0")}</p>
                <h4 className="mt-1 font-semibold">{p.step}</h4>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-2">{p.body}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* Proof */}
        <div className="mt-16">
          <h3 className="font-display text-2xl font-semibold tracking-tight">Proof</h3>
          <p className="mt-3 max-w-2xl leading-relaxed text-ink-2">
            The strongest proof is what already runs in production. These builds are written up in full above.
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {REAL_PROOF.map((p) => (
              <li key={p.href}>
                <a
                  href={p.href}
                  className="group flex h-full items-start justify-between gap-4 rounded-lg border border-line bg-surface p-5 transition-colors hover:border-line-strong"
                >
                  <span>
                    <span className="font-medium">{p.label}</span>
                    <span className="mt-1 block text-[0.95rem] text-ink-2">{p.detail}</span>
                  </span>
                  <ArrowRight aria-hidden className="mt-1 h-4 w-4 shrink-0 -rotate-90 text-ink-3 transition-colors group-hover:text-accent-ink" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Concept work, clearly labelled */}
        <div id="concepts" className="mt-16">
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
            <h3 className="font-display text-2xl font-semibold tracking-tight">Concept work</h3>
            <p className="chip">Concepts · fictional businesses · not clients</p>
          </div>
          <p className="mt-3 max-w-2xl leading-relaxed text-ink-2">
            Three complete websites I designed and built for made-up businesses, to show the client-facing side: quote
            funnels, menus and reservations, services and bookings. Every page says it is a concept. The forms send
            nothing.
          </p>
          <ul className="mt-6 grid gap-6 md:grid-cols-3">
            {CONCEPTS.map((c) => (
              <li key={c.slug} className="flex flex-col overflow-hidden rounded-lg border border-line bg-surface">
                <Image
                  src={c.shot}
                  width={1920}
                  height={1200}
                  alt={`${c.name} concept website, desktop view`}
                  sizes="(min-width: 1216px) 380px, (min-width: 768px) 31vw, 100vw"
                  className="block h-auto w-full border-b border-line"
                />
                <div className="flex flex-1 flex-col p-5">
                  <p className="eyebrow">Concept · {c.industry}</p>
                  <h4 className="mt-1.5 font-semibold">{c.name}</h4>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-2">{c.description}</p>
                  <a href={c.href} className="link mt-4 w-fit pt-1 text-sm font-medium sm:mt-auto">
                    Open the {c.name} concept
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
