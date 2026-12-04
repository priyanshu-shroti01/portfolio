import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page-x py-24 sm:py-32">
      <p className="eyebrow">404</p>
      <h1 className="mt-3 font-display text-[clamp(2rem,5vw,3.4rem)] font-bold tracking-tight">This page doesn&apos;t exist.</h1>
      <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink-2">It may have moved when the site became more than one page.</p>
      <div className="mt-8 flex flex-wrap gap-2">
        <Link href="/" className="btn-primary">
          Home
        </Link>
        <Link href="/work" className="btn-secondary">
          All work
        </Link>
        <Link href="/case-studies" className="btn-secondary">
          Case studies
        </Link>
      </div>
    </div>
  );
}
