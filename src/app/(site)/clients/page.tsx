import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { InquiryForm } from "@/components/InquiryForm";
import { PageHeader } from "@/components/PageHeader";
import { PROCESS, SERVICES } from "@/data/clients";
import { CONCEPTS } from "@/data/concepts";
import { getProject } from "@/data/projects";
import { SITE } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "For clients: websites, integrations and AI agents",
  description:
    "I take freelance projects: business websites and web apps, WHMCS and WordPress modules, payment and WhatsApp integrations, automation and AI agents with human approval. How a project runs, the proof, and how to start.",
  path: "/clients",
});

const PROOF: { slug: string; detail: string }[] = [
  { slug: "shroti-host", detail: "website, store, billing portal, payments and licensing for my own business" },
  { slug: "whatsapp-manager", detail: "one of five modules sold to other hosting companies" },
  { slug: "upi-qr-auto-confirm", detail: "UPI payments confirmed and credited automatically, exactly once" },
  { slug: "ai-operations-console", detail: "agents with real tools, where a person approves what matters" },
  { slug: "washroti", detail: "a multi-tenant WhatsApp platform, built to pass a security review" },
  { slug: "video-studio", detail: "a full product, from brief to published video" },
];

function H2({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="font-display text-[clamp(1.6rem,3vw,2.1rem)] font-bold tracking-tight">
      {children}
    </h2>
  );
}

export default function ClientsPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "For clients", path: "/clients" }]}
        eyebrow="Freelance projects"
        title="Need something built? I take freelance projects."
        lead={
          <p>
            I build for clients the way I build for my own business: scoped in writing, tested before launch and supported
            after it. You work with me directly, from the first call to the launch.
          </p>
        }
      >
        <div className="mt-7 flex flex-wrap gap-2">
          <a href="#start" className="btn-primary">
            Start a project <ArrowRight aria-hidden className="h-4 w-4" />
          </a>
          <a href={`mailto:${SITE.email}?subject=${encodeURIComponent("Project inquiry")}`} className="btn-secondary">
            Email {SITE.email}
          </a>
        </div>
      </PageHeader>

      <div className="page-x grid gap-20 py-14 sm:py-20">
        <section aria-labelledby="build-title">
          <H2 id="build-title">What I build</H2>
          <ul className="mt-6 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s) => (
              <li key={s.title} className="flex flex-col bg-surface p-6">
                <h3 className="font-semibold">{s.title}</h3>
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
        </section>

        <section aria-labelledby="process-title">
          <H2 id="process-title">How a project runs</H2>
          <ol className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
            {PROCESS.map((p, i) => (
              <li key={p.step} className="border-t-2 border-line pt-4 first:border-accent">
                <p className="font-mono text-xs text-accent-ink">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-1 font-semibold">{p.step}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-2">{p.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="proof-title">
          <H2 id="proof-title">Proof</H2>
          <p className="mt-3 max-w-2xl leading-relaxed text-ink-2">
            The strongest proof is what already runs in production. Each of these has its own page with how it works.
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {PROOF.map((p) => {
              const project = getProject(p.slug);
              if (!project) return null;
              return (
                <li key={p.slug}>
                  <Link
                    href={`/work/${p.slug}`}
                    className="group flex h-full items-start justify-between gap-4 rounded-lg border border-line bg-surface p-5 transition-colors hover:border-line-strong"
                  >
                    <span>
                      <span className="font-medium group-hover:underline group-hover:decoration-accent-ink group-hover:underline-offset-4">
                        {project.name}
                      </span>
                      <span className="mt-1 block text-[0.95rem] text-ink-2">{p.detail}</span>
                    </span>
                    <ArrowRight aria-hidden className="mt-1 h-4 w-4 shrink-0 text-ink-3 transition-colors group-hover:text-accent-ink" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        <section aria-labelledby="concepts-title" id="concepts">
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
            <H2 id="concepts-title">Concept work</H2>
            <p className="chip">Concepts · fictional businesses · not clients</p>
          </div>
          <p className="mt-3 max-w-2xl leading-relaxed text-ink-2">
            Three complete websites I designed and built for made-up businesses, to show the client-facing side: quote
            funnels, menus and reservations, services and bookings. Every page says it is a concept. The forms send nothing.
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
                  <h3 className="mt-1.5 font-semibold">{c.name}</h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-2">{c.description}</p>
                  <Link href={c.href} prefetch={false} className="link mt-4 w-fit pt-1 text-sm font-medium sm:mt-auto">
                    Open the {c.name} concept
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="start-title" id="start" className="grid gap-8 rounded-lg border border-line bg-surface p-6 sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow text-accent-ink">Start a project</p>
            <H2 id="start-title">Tell me what you need.</H2>
            <p className="mt-3 leading-relaxed text-ink-2">
              I&apos;ll reply by email, and we&apos;ll scope it together before anything is agreed. No prices or timelines
              until the scope is clear.
            </p>
            <p className="mt-5 text-sm text-ink-2">
              Or email{" "}
              <a className="link break-all" href={`mailto:${SITE.email}?subject=${encodeURIComponent("Project inquiry")}`}>
                {SITE.email}
              </a>
            </p>
          </div>
          <div className="lg:col-span-8">
            <InquiryForm />
          </div>
        </section>
      </div>
    </>
  );
}
