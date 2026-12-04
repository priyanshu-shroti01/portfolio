import { Mail } from "lucide-react";
import { CopyEmail } from "@/components/CopyEmail";
import { InquiryForm } from "@/components/InquiryForm";
import { ExternalLink, GitHubIcon, LinkedInIcon, SectionHead } from "@/components/ui";
import { ROLE_MAILTO, SITE } from "@/data/site";

export function Contact() {
  return (
    <section aria-labelledby="contact-title" id="contact" className="py-16 sm:py-24">
      <div className="page-x">
        <SectionHead id="contact-title" index="05" label="Contact" title="Two ways in.">
          <p>Hiring for a role, or have a project in mind. Either way, it comes straight to my inbox.</p>
        </SectionHead>

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          <div id="hire" className="rounded-lg border border-line bg-surface p-6 sm:p-8 lg:col-span-5">
            <p className="eyebrow text-accent-ink">For employers</p>
            <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight">Hiring for a full-time role</h3>
            <p className="mt-3 leading-relaxed text-ink-2">
              I&apos;m looking for a full-stack, backend or applied-AI engineering role. Email me about the role, or find
              me on LinkedIn.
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

          <div id="start" className="rounded-lg border border-line bg-surface p-6 sm:p-8 lg:col-span-7">
            <p className="eyebrow text-accent-ink">For clients</p>
            <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight">Start a project</h3>
            <p className="mt-3 mb-6 leading-relaxed text-ink-2">
              Tell me what you need. I&apos;ll reply by email, and we&apos;ll scope it together before anything is
              agreed.
            </p>
            <InquiryForm />
          </div>
        </div>
      </div>
    </section>
  );
}
