import { SectionHead } from "@/components/ui";
import { CERTIFICATIONS, EDUCATION, EXPERIENCE, RECOGNITION, STACK } from "@/data/about";

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-line pt-4">
      <h3 className="eyebrow">{title}</h3>
      <div className="mt-3">{children}</div>
    </div>
  );
}

export function About() {
  return (
    <section aria-labelledby="about-title" id="about" className="border-t border-line bg-raised py-16 sm:py-24">
      <div className="page-x">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHead id="about-title" index="04" label="About" title="Hi, I'm Priyanshu." />
            <div className="mt-6 space-y-4 text-[1.05rem] leading-relaxed text-ink-2">
              <p>
                I&apos;m a full-stack and backend engineer from India. I studied Computer Science and Engineering at
                GD Goenka University in Gurugram, and while I was there I started Shroti Host, a web hosting business,
                and built the software it runs on.
              </p>
              <p>
                I like the part of the job that starts after the code runs: deploys that check themselves and roll back
                cleanly, tools that refuse the wrong action instead of trusting someone to notice, and tracing a slow
                page or a failed payment to its real cause.
              </p>
              <p>
                I&apos;m looking for a full-time full-stack, backend or applied-AI engineering role, and I take
                freelance projects.
              </p>
            </div>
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

        <div className="mt-16">
          <h3 className="font-display text-2xl font-semibold tracking-tight">Tools I use</h3>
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
        </div>
      </div>
    </section>
  );
}
