import { BuildMedia } from "@/components/BuildMedia";
import { PrivilegeDiagram } from "@/components/PrivilegeDiagram";
import { ExternalLink, SectionHead } from "@/components/ui";
import { BUILDS, SMALLER_BUILDS, type Build } from "@/data/builds";

function Media({ build }: { build: Build }) {
  if (build.media.length === 0) return <PrivilegeDiagram />;
  const [first, second] = build.media;
  if (first.kind === "image" && second?.kind === "image") {
    return (
      <div className="grid gap-4">
        <BuildMedia media={first} sizes="(min-width: 1216px) 680px, (min-width: 1024px) 56vw, 100vw" />
        <BuildMedia media={second} sizes="(min-width: 1216px) 680px, (min-width: 1024px) 56vw, 100vw" />
        {build.privilegeDiagram && <PrivilegeDiagram />}
      </div>
    );
  }
  if (first.kind ==="loop" && second) {
    return (
      <div className="grid grid-cols-[minmax(0,0.42fr)_minmax(0,1fr)] items-start gap-3 sm:gap-4">
        <BuildMedia media={first} sizes="(min-width: 1024px) 180px, 35vw" />
        <BuildMedia media={second} sizes="(min-width: 1024px) 440px, 60vw" />
      </div>
    );
  }
  return <BuildMedia media={first} sizes="(min-width: 1216px) 680px, (min-width: 1024px) 56vw, 100vw" />;
}

function BuildCase({ build, index }: { build: Build; index: number }) {
  const n = String(index + 1).padStart(2, "0");
  return (
    <article
      id={`build-${build.id}`}
      aria-labelledby={`build-${build.id}-title`}
      className="grid gap-8 border-t border-line pt-10 sm:pt-14 lg:grid-cols-12 lg:gap-12"
    >
      <div className="lg:col-span-5">
        <p className="eyebrow">
          <span className="text-accent-ink">{n}</span> · {build.status}
        </p>
        <h3
          id={`build-${build.id}-title`}
          className="mt-3 font-display text-[clamp(1.6rem,3vw,2.2rem)] font-bold leading-tight tracking-tight"
        >
          {build.name}
        </h3>
        <p className="mt-4 text-[1.05rem] leading-relaxed text-ink-2">{build.summary}</p>

        <div className="mt-6 border-l-2 border-accent pl-4">
          <p className="eyebrow">The judgment call</p>
          <p className="mt-1.5 font-medium">{build.judgment.title}</p>
          <p className="mt-1 text-[0.95rem] leading-relaxed text-ink-2">{build.judgment.body}</p>
        </div>

        <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {build.links.map((link) => (
            <li key={link.href}>
              <ExternalLink href={link.href}>{link.label}</ExternalLink>
            </li>
          ))}
        </ul>
      </div>

      <div className="lg:col-span-7">
        <Media build={build} />
        <h4 className="eyebrow mt-8">How it works</h4>
        <ul className="mt-3 grid gap-3">
          {build.how.map((line) => (
            <li key={line} className="flex gap-3 text-[0.95rem] leading-relaxed text-ink-2">
              <span aria-hidden className="mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-[1px] bg-accent" />
              <span>{line}</span>
            </li>
          ))}
        </ul>
        <ul aria-label="Stack" className="mt-5 flex flex-wrap gap-1.5">
          {build.stack.map((s) => (
            <li key={s} className="chip">
              {s}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export function Builds() {
  return (
    <section aria-labelledby="builds-title" id="builds" className="py-16 sm:py-24">
      <div className="page-x">
        <SectionHead id="builds-title" index="01" label="Builds" title="What I've built, and how it works.">
          <p>
            Six things I designed and built. Each one has a live page or public code you can open, and each
            write-up says what it does, how it&apos;s built and the decision that mattered most.
          </p>
        </SectionHead>

        <nav aria-label="Builds on this page" className="mt-10">
          <ol className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {BUILDS.map((build, i) => (
              <li key={build.id} className="bg-surface">
                <a
                  href={`#build-${build.id}`}
                  className="group flex h-full gap-4 p-4 transition-colors hover:bg-raised sm:p-5"
                >
                  <span className="font-mono text-sm text-accent-ink">{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    <span className="block font-medium group-hover:underline group-hover:decoration-accent-ink group-hover:underline-offset-4">
                      {build.name}
                    </span>
                    <span className="mt-0.5 block text-sm text-ink-3">{build.status}</span>
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-14 grid gap-14 sm:mt-20 sm:gap-20">
          {BUILDS.map((build, i) => (
            <BuildCase key={build.id} build={build} index={i} />
          ))}
        </div>

        <div className="mt-16 border-t border-line pt-10">
          <h3 className="eyebrow">Smaller open source</h3>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2">
            {SMALLER_BUILDS.map((b) => (
              <li key={b.href} className="rounded-lg border border-line bg-surface p-5">
                <ExternalLink href={b.href} className="font-medium text-ink hover:text-accent-ink">
                  {b.name}
                </ExternalLink>
                <p className="mt-1.5 text-[0.95rem] leading-relaxed text-ink-2">{b.summary}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
