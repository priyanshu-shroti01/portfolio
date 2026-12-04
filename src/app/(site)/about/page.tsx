import { Mail } from "lucide-react";
import Link from "next/link";
import { CopyEmail } from "@/components/CopyEmail";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { ExternalLink, GitHubIcon, LinkedInIcon } from "@/components/ui";
import { CERTIFICATIONS, EDUCATION, EXPERIENCE, RECOGNITION, STACK } from "@/data/about";
import { ROLE_MAILTO, SITE } from "@/data/site";
import { personJsonLd } from "@/lib/person";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About",
  description:
    "Full-stack and backend engineer from India. B.Tech. in Computer Science and Engineering, GD Goenka University. Looking for a full-time full-stack, backend or applied-AI role.",
  path: "/about",
});

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-line pt-4">
      <h2 className="eyebrow">{title}</h2>
      <div className="mt-3">{children}</div>
    </div>
  );
}

export default function AboutPage() {
  return (
    <>
      <PageHeader crumbs={[{ name: "About", path: "/about" }]} eyebrow="Full-stack and backend engineer · India" title="Hi, I'm Priyanshu." />

      <div className="page-x py-12 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-4 text-[1.08rem] leading-relaxed text-ink-2 lg:col-span-6">
            <p>
              I&apos;m a full-stack and backend engineer from India. I studied Computer Science and Engineering at GD Goenka
              University in Gurugram, and while I was there I started Shroti Host, a web hosting business, and built the
              software it runs on: the website, the billing portal, the payment gateways, the license server, a WhatsApp
              platform and the AI operations console that works its tickets.
            </p>
            <p>
              I like the part of the job that starts after the code runs: deploys that check themselves and roll back
              cleanly, tools that refuse the wrong action instead of trusting someone to notice, and tracing a slow page or
              a failed payment to its real cause. The{" "}
              <Link href="/case-studies" className="link">
                case studies
              </Link>{" "}
              are the best picture of how I work.
            </p>
            <p>
              I&apos;m looking for a full-time full-stack, backend or applied-AI engineering role, and I take{" "}
              <Link href="/clients" className="link">
                freelance projects
              </Link>
              .
            </p>
          </div>

          <div className="grid content-start gap-6 lg:col-span-5 lg:col-start-8">
            <Group title="Education">
              <p className="font-medium">{EDUCATION.degree}</p>
              <p className="text-ink-2">
                {EDUCATION.school}, {EDUCATION.years}
              </p>
            </Group>
            <Group title="Experience">
              <ul className="space-y-3">
                {EXPERIENCE.map((e) => (
                  <li key={e.role}>
                    <p className="font-medium">
                      {e.role}, {e.org}
                    </p>
                    <p className="text-ink-2">{e.detail}</p>
                  </li>
                ))}
              </ul>
            </Group>
            <Group title="Recognition">
              {RECOGNITION.map((r) => (
                <div key={r.title}>
                  <p className="font-medium">{r.title}</p>
                  <p className="text-ink-2">{r.detail}</p>
                </div>
              ))}
            </Group>
            <Group title="Certifications">
              <ul className="space-y-1">
                {CERTIFICATIONS.map((c) => (
                  <li key={c.title}>
                    <span className="font-medium">{c.title}</span> <span className="text-ink-2">· {c.issuer}</span>
                  </li>
                ))}
              </ul>
            </Group>
          </div>
        </div>

        <section aria-labelledby="tools-title" className="mt-16">
          <h2 id="tools-title" className="font-display text-2xl font-semibold tracking-tight">
            Tools I use
          </h2>
          <dl className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {STACK.map((g) => (
              <div key={g.group}>
                <dt className="eyebrow">{g.group}</dt>
                <dd className="mt-3">
                  <ul className="flex flex-wrap gap-1.5">
                    {g.items.map((item) => (
                      <li key={item} className="chip">
                        {item}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="hire-title" id="hire" className="mt-16 grid gap-6 lg:grid-cols-12">
          <div className="rounded-lg border border-line bg-surface p-6 sm:p-8 lg:col-span-7">
            <p className="eyebrow text-accent-ink">For employers</p>
            <h2 id="hire-title" className="mt-2 font-display text-2xl font-semibold tracking-tight">
              Hiring for a full-time role
            </h2>
            <p className="mt-3 leading-relaxed text-ink-2">
              I&apos;m looking for a full-stack, backend or applied-AI engineering role. Email me about the role, or find me
              on LinkedIn.
            </p>
            <p className="mt-5 select-all break-all font-mono text-[0.95rem]">{SITE.email}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <a href={ROLE_MAILTO} className="btn-primary">
                <Mail aria-hidden className="h-4 w-4" /> Email me
              </a>
              <CopyEmail email={SITE.email} />
            </div>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-5 text-sm">
              <li>
                <ExternalLink href={SITE.linkedin}>
                  <LinkedInIcon /> LinkedIn
                </ExternalLink>
              </li>
              <li>
                <ExternalLink href={SITE.github}>
                  <GitHubIcon /> GitHub
                </ExternalLink>
              </li>
              {SITE.resumeUrl && (
                <li>
                  <a className="link" href={SITE.resumeUrl} download>
                    Résumé (PDF)
                  </a>
                </li>
              )}
            </ul>
          </div>
          <div className="flex flex-col justify-between rounded-lg border border-line bg-surface p-6 sm:p-8 lg:col-span-5">
            <div>
              <p className="eyebrow text-accent-ink">For clients</p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight">Have a project?</h2>
              <p className="mt-3 leading-relaxed text-ink-2">
                Websites, web apps, WHMCS and WordPress modules, payment and WhatsApp integrations, and AI agents.
              </p>
            </div>
            <div className="mt-6">
              <Link href="/clients#start" className="btn-primary">
                Start a project
              </Link>
            </div>
          </div>
        </section>
      </div>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ProfilePage", mainEntity: { ...personJsonLd, "@context": undefined } }} />
    </>
  );
}
