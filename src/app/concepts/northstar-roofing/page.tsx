"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  ClipboardCheck,
  Clock,
  CloudLightning,
  Droplets,
  FileCheck2,
  Hammer,
  HardHat,
  Layers,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Star,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { FullQuoteForm, MiniQuoteForm } from "./forms";

const PHONE_DISPLAY = "(555) 012-4788";
const PHONE_TEL = "tel:+15550124788";
const EMAIL = "hello@northstarroofing.example";
const ADDRESS = "4820 Trailview Parkway, Suite 210, Fort Worth, TX 76107";

const NAV_LINKS: { label: string; href: string }[] = [
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why-us" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Areas", href: "#areas" },
  { label: "Contact", href: "#contact" },
];

const SERVICES: { icon: LucideIcon; title: string; blurb: string }[] = [
  {
    icon: Hammer,
    title: "Roof Repair",
    blurb:
      "Leaks, missing shingles, flashing failures, and wind damage — diagnosed properly and fixed right the first time, with matched materials.",
  },
  {
    icon: Layers,
    title: "Roof Replacement",
    blurb:
      "Full tear-off and re-roof with architectural shingle, metal, or tile systems, installed to manufacturer spec by a dedicated crew.",
  },
  {
    icon: CloudLightning,
    title: "Storm Damage Restoration",
    blurb:
      "Hail and wind are a fact of life in North Texas. We document damage thoroughly and restore your roof from decking to ridge cap.",
  },
  {
    icon: Droplets,
    title: "Gutter Systems",
    blurb:
      "Seamless gutters, oversized downspouts, and leaf protection sized for Texas downpours — protecting your foundation as well as your roof.",
  },
  {
    icon: ClipboardCheck,
    title: "Roof Inspections",
    blurb:
      "Free, no-obligation inspections with a photo report you keep. Ideal before buying, selling, or after any major storm rolls through.",
  },
  {
    icon: Building2,
    title: "Commercial Roofing",
    blurb:
      "TPO, modified bitumen, and metal systems for offices, retail, and light industrial — scheduled around your business, not ours.",
  },
];

const WHY_FEATURES: { icon: LucideIcon; title: string; copy: string }[] = [
  {
    icon: ShieldCheck,
    title: "Workmanship warranty in writing",
    copy:
      "Every full roof we install is covered by our own workmanship warranty on top of the manufacturer warranty — and both are registered in your name before we leave.",
  },
  {
    icon: FileCheck2,
    title: "Insurance-claim guidance",
    copy:
      "After a storm, we document the damage, meet your adjuster on site, and walk you through the claim paperwork so nothing gets missed or rushed.",
  },
  {
    icon: HardHat,
    title: "Local, supervised crews",
    copy:
      "Your roof is built by crews who live and work in the Metroplex, led by a supervisor who is on your site — not managing three jobs from a truck across town.",
  },
];

const PROCESS_STEPS: { step: string; title: string; copy: string }[] = [
  {
    step: "01",
    title: "Free inspection",
    copy:
      "We walk the roof, attic to ridge, and hand you a photo report of exactly what we found — even if the news is that your roof is fine.",
  },
  {
    step: "02",
    title: "Clear written estimate",
    copy:
      "Line-item pricing with material options explained in plain English. No pressure tactics, no mystery numbers, no expiring discounts.",
  },
  {
    step: "03",
    title: "Build day",
    copy:
      "A dedicated crew protects your landscaping, builds to manufacturer spec, and runs a magnetic sweep for nails before leaving your property.",
  },
  {
    step: "04",
    title: "Walkthrough & warranty",
    copy:
      "We inspect the finished roof together, answer every question, and register your workmanship and manufacturer warranties on the spot.",
  },
];

const SHINGLE_ROWS =
  "repeating-linear-gradient(0deg, rgba(2,6,23,0.28) 0px, rgba(2,6,23,0.28) 2px, transparent 2px, transparent 15px)";
const WEATHER_STREAKS =
  "repeating-linear-gradient(105deg, rgba(2,6,23,0.16) 0px, rgba(2,6,23,0.16) 7px, transparent 7px, transparent 24px)";
const AMBER_SHEEN =
  "linear-gradient(150deg, rgba(245,158,11,0.28) 0%, rgba(245,158,11,0) 48%)";

const GALLERY_TILES: {
  title: string;
  city: string;
  before: string;
  after: string;
}[] = [
  {
    title: "Asphalt Shingle Replacement",
    city: "Plano",
    before: `${WEATHER_STREAKS}, ${SHINGLE_ROWS}, linear-gradient(155deg, #8a7a63 0%, #5c4f40 100%)`,
    after: `${AMBER_SHEEN}, ${SHINGLE_ROWS}, linear-gradient(155deg, #334155 0%, #0f172a 100%)`,
  },
  {
    title: "Hail Damage Restoration",
    city: "McKinney",
    before: `${WEATHER_STREAKS}, ${SHINGLE_ROWS}, linear-gradient(155deg, #7d7468 0%, #4c463d 100%)`,
    after: `${AMBER_SHEEN}, ${SHINGLE_ROWS}, linear-gradient(155deg, #3f4a5f 0%, #111a2e 100%)`,
  },
  {
    title: "Standing-Seam Metal Roof",
    city: "Fort Worth",
    before: `${WEATHER_STREAKS}, ${SHINGLE_ROWS}, linear-gradient(155deg, #6e6257 0%, #453c33 100%)`,
    after: `${AMBER_SHEEN}, repeating-linear-gradient(90deg, rgba(2,6,23,0.3) 0px, rgba(2,6,23,0.3) 2px, transparent 2px, transparent 22px), linear-gradient(155deg, #47566e 0%, #131c30 100%)`,
  },
  {
    title: "Full Tear-Off & Re-Deck",
    city: "Arlington",
    before: `${WEATHER_STREAKS}, ${SHINGLE_ROWS}, linear-gradient(155deg, #857263 0%, #52443a 100%)`,
    after: `${AMBER_SHEEN}, ${SHINGLE_ROWS}, linear-gradient(155deg, #2f3b52 0%, #0d1526 100%)`,
  },
  {
    title: "Gutter & Fascia Upgrade",
    city: "Frisco",
    before: `${WEATHER_STREAKS}, ${SHINGLE_ROWS}, linear-gradient(155deg, #79705f 0%, #4a4336 100%)`,
    after: `${AMBER_SHEEN}, ${SHINGLE_ROWS}, linear-gradient(155deg, #384863 0%, #101a2d 100%)`,
  },
  {
    title: "Commercial TPO System",
    city: "Dallas",
    before: `${WEATHER_STREAKS}, ${SHINGLE_ROWS}, linear-gradient(155deg, #6f6a60 0%, #423e36 100%)`,
    after: `${AMBER_SHEEN}, repeating-linear-gradient(0deg, rgba(2,6,23,0.18) 0px, rgba(2,6,23,0.18) 2px, transparent 2px, transparent 30px), linear-gradient(155deg, #52607a 0%, #162036 100%)`,
  },
];

const REVIEWS: { quote: string; name: string; city: string }[] = [
  {
    quote:
      "Hail took out half the neighborhood last spring. Northstar met our adjuster on the roof, handled the paperwork, and the new roof was on before some neighbors had even gotten a callback.",
    name: "Marcus T.",
    city: "Frisco",
  },
  {
    quote:
      "Tear-off to final sweep in one day, and the yard was cleaner when they left than when they arrived. The supervisor walked the whole roof with me before asking for a dime.",
    name: "Dana R.",
    city: "Fort Worth",
  },
  {
    quote:
      "Two other companies quoted me a full replacement. Northstar inspected it, showed me photos, and fixed the actual problem for a fraction of that. That honesty won all my future business.",
    name: "Priya K.",
    city: "Plano",
  },
];

const CITIES: string[] = [
  "Dallas",
  "Fort Worth",
  "Plano",
  "Arlington",
  "Frisco",
  "McKinney",
  "Irving",
  "Denton",
];

function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function RoofMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <rect width="40" height="40" rx="10" fill="#f59e0b" />
      <path
        d="M8 26 20 14l12 12"
        fill="none"
        stroke="#0f172a"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14 31h12"
        fill="none"
        stroke="#0f172a"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="m28.5 5.5 1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1z"
        fill="#0f172a"
      />
    </svg>
  );
}

function SectionIntro({
  eyebrow,
  title,
  copy,
  dark = false,
}: {
  eyebrow: string;
  title: string;
  copy?: string;
  dark?: boolean;
}) {
  return (
    <Reveal className="max-w-2xl">
      <p
        className={`text-xs font-bold uppercase tracking-[0.22em] ${
          dark ? "text-amber-400" : "text-amber-700"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-3 text-3xl font-bold tracking-tight sm:text-4xl [font-family:var(--font-ns-display)] ${
          dark ? "text-white" : "text-slate-900"
        }`}
      >
        {title}
      </h2>
      {copy ? (
        <p
          className={`mt-4 text-base leading-relaxed ${
            dark ? "text-slate-300" : "text-slate-600"
          }`}
        >
          {copy}
        </p>
      ) : null}
    </Reveal>
  );
}

function Stars() {
  return (
    <div
      className="flex items-center gap-1"
      role="img"
      aria-label="Rated 5 out of 5 stars"
    >
      {[0, 1, 2, 3, 4].map((i) => (
        <Star
          key={i}
          className="h-4 w-4 fill-amber-400 text-amber-400"
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400";

export default function NorthstarRoofingConcept() {
  return (
    <div id="top" className="bg-slate-950">
      {/* Disclosure bar */}
      <div className="border-b border-white/10 bg-[#0b0d14]">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-0 px-4 py-1.5 text-[11px] text-slate-400 sm:text-xs">
          <p className="py-1.5">
            Concept website — fictional business, designed &amp; built by
            Priyanshu Shroti
          </p>
          <p className="flex items-center gap-5">
            <Link
              href="/#websites"
              className={`-my-1.5 inline-flex min-h-[44px] items-center py-1.5 font-medium text-slate-300 underline decoration-slate-600 underline-offset-4 transition hover:text-white ${focusRing}`}
            >
              Portfolio
            </Link>
            <Link
              href="/#contact"
              className={`-my-1.5 inline-flex min-h-[44px] items-center py-1.5 font-medium text-amber-400 underline decoration-amber-400/40 underline-offset-4 transition hover:text-amber-300 ${focusRing}`}
            >
              Start your project
            </Link>
          </p>
        </div>
      </div>

      {/* Sticky header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/90 backdrop-blur">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-2 px-4 md:h-[72px]">
          <a
            href="#top"
            className={`flex min-h-[44px] shrink-0 items-center gap-2.5 rounded-lg ${focusRing}`}
          >
            <RoofMark className="h-9 w-9" />
            <span className="text-base font-bold tracking-tight text-white sm:text-lg [font-family:var(--font-ns-display)]">
              Northstar{" "}
              <span className="hidden font-semibold text-slate-400 min-[400px]:inline">
                Roofing
              </span>
            </span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`rounded-lg px-3 py-2.5 text-sm font-medium text-slate-300 transition hover:bg-white/5 hover:text-white ${focusRing}`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={PHONE_TEL}
              className={`hidden min-h-[44px] items-center gap-2 rounded-lg px-3 text-sm font-semibold text-white transition hover:text-amber-300 md:inline-flex ${focusRing}`}
            >
              <Phone className="h-4 w-4 text-amber-400" aria-hidden="true" />
              {PHONE_DISPLAY}
            </a>
            <a
              href={PHONE_TEL}
              aria-label={`Call Northstar Roofing at ${PHONE_DISPLAY}`}
              className={`inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 text-white transition hover:border-amber-400/60 hover:text-amber-300 md:hidden ${focusRing}`}
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
            </a>
            <a
              href="#quote"
              className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-amber-400 px-3.5 py-2.5 text-sm font-bold text-slate-950 shadow-[0_8px_24px_-10px_rgba(245,158,11,0.7)] transition hover:bg-amber-300 sm:px-4 ${focusRing}`}
            >
              <span className="hidden sm:inline">Get a Free Quote</span>
              <span className="sm:hidden">Free Quote</span>
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden bg-slate-950">
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(900px 520px at 85% -10%, rgba(245,158,11,0.16), transparent 62%), radial-gradient(720px 460px at -12% 34%, rgba(59,130,246,0.12), transparent 62%), linear-gradient(180deg, #0f172a 0%, #0b1222 55%, #0a0f1d 100%)",
            }}
          />
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-32 w-full sm:h-48"
            viewBox="0 0 1440 240"
            preserveAspectRatio="none"
          >
            <path
              d="M0 240V170h120l70-60 70 60h140l80-74 80 74h140l80-50 80 50h140l90-80 90 80h140l60-40 60 40h40v70Z"
              fill="#111c33"
              opacity="0.55"
            />
            <path
              d="M0 240v-40h90l70-60 70 60h140l80-72 80 72h150l80-50 80 50h140l80-78 80 78h150l60-40 90 40v40Z"
              fill="#070b16"
            />
          </svg>

          <div className="relative mx-auto grid w-full max-w-6xl gap-12 px-4 pb-24 pt-14 sm:pb-32 md:pt-20 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-14 lg:pb-36 lg:pt-24">
            <div>
              <Reveal>
                <p className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">
                  Dallas–Fort Worth, Texas
                </p>
                <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl [font-family:var(--font-ns-display)]">
                  A stronger roof over everything{" "}
                  <span className="text-amber-400">you love.</span>
                </h1>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                  Northstar Roofing repairs, replaces, and restores roofs across
                  the Metroplex — with local crews, straight answers, and
                  workmanship we stand behind in writing.
                </p>
              </Reveal>

              <Reveal delay={0.1}>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href="#quote"
                    className={`inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-amber-400 px-6 py-3 text-sm font-bold text-slate-950 shadow-[0_12px_32px_-12px_rgba(245,158,11,0.8)] transition hover:bg-amber-300 ${focusRing}`}
                  >
                    Get a Free Quote
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href="#services"
                    className={`inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/40 hover:bg-white/10 ${focusRing}`}
                  >
                    Our Services
                  </a>
                </div>
              </Reveal>

              <Reveal delay={0.18}>
                <ul className="mt-8 flex flex-wrap gap-2.5">
                  {[
                    { icon: ShieldCheck, label: "Licensed & insured" },
                    { icon: ClipboardCheck, label: "Free inspections" },
                    { icon: CloudLightning, label: "Storm damage specialists" },
                  ].map((chip) => (
                    <li
                      key={chip.label}
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-200"
                    >
                      <chip.icon
                        className="h-3.5 w-3.5 text-amber-400"
                        aria-hidden="true"
                      />
                      {chip.label}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <Reveal delay={0.15} className="lg:justify-self-end lg:w-full lg:max-w-md">
              <div className="rounded-2xl border border-white/10 bg-white p-6 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.7)] sm:p-7">
                <h2 className="text-xl font-bold tracking-tight text-slate-900 [font-family:var(--font-ns-display)]">
                  Request a free quote
                </h2>
                <p className="mt-1.5 text-sm text-slate-500">
                  Tell us what you need — we call back within one business day.
                </p>
                <div className="mt-5">
                  <MiniQuoteForm />
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="scroll-mt-24 bg-white">
          <div className="mx-auto w-full max-w-6xl px-4 py-16 md:py-24">
            <SectionIntro
              eyebrow="What we do"
              title="Every roof, every system, done to spec"
              copy="From a single missing shingle to a full commercial re-roof, one team owns your project from inspection to final walkthrough."
            />
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 md:mt-12">
              {SERVICES.map((service, index) => (
                <Reveal key={service.title} delay={index * 0.05}>
                  <article className="group h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-amber-300 hover:shadow-lg">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-600 ring-1 ring-amber-100 transition group-hover:bg-amber-400 group-hover:text-slate-950">
                      <service.icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-lg font-bold tracking-tight text-slate-900 [font-family:var(--font-ns-display)]">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {service.blurb}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Why Northstar */}
        <section id="why-us" className="scroll-mt-24 bg-[#0f172a]">
          <div className="mx-auto w-full max-w-6xl px-4 py-16 md:py-24">
            <SectionIntro
              dark
              eyebrow="Why Northstar"
              title="Built like we’d build it for our own family"
              copy="No subcontractor roulette, no disappearing act after the check clears. Just a local company that answers the phone."
            />
            <div className="mt-10 grid gap-6 md:mt-12 md:grid-cols-3">
              {WHY_FEATURES.map((feature, index) => (
                <Reveal key={feature.title} delay={index * 0.07}>
                  <div className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-amber-400/10 text-amber-400 ring-1 ring-amber-400/25">
                      <feature.icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-lg font-bold tracking-tight text-white [font-family:var(--font-ns-display)]">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {feature.copy}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.15}>
              <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-amber-400/25 bg-gradient-to-r from-amber-400/15 via-amber-400/5 to-transparent p-6 sm:flex-row sm:items-center">
                <p className="text-sm font-semibold text-amber-100 sm:text-base">
                  Every estimate in writing. Every job supervised on site. Every
                  roof registered under warranty.
                </p>
                <a
                  href="#quote"
                  className={`inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-lg bg-amber-400 px-5 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-amber-300 ${focusRing}`}
                >
                  Book a free inspection
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Process */}
        <section className="bg-slate-50">
          <div className="mx-auto w-full max-w-6xl px-4 py-16 md:py-24">
            <SectionIntro
              eyebrow="How it works"
              title="Four steps, zero surprises"
              copy="You always know what happens next, what it costs, and who is on your roof."
            />
            <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 md:mt-12">
              {PROCESS_STEPS.map((step, index) => (
                <motion.li
                  key={step.step}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <span
                    className="text-4xl font-extrabold tracking-tight text-amber-400 [font-family:var(--font-ns-display)]"
                    aria-hidden="true"
                  >
                    {step.step}
                  </span>
                  <h3 className="mt-3 text-base font-bold tracking-tight text-slate-900 [font-family:var(--font-ns-display)]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {step.copy}
                  </p>
                </motion.li>
              ))}
            </ol>
          </div>
        </section>

        {/* Gallery */}
        <section id="gallery" className="scroll-mt-24 bg-white">
          <div className="mx-auto w-full max-w-6xl px-4 py-16 md:py-24">
            <SectionIntro
              eyebrow="Recent work"
              title="From weathered to watertight"
              copy="Stylized before-and-after concepts of the project types we handle every week across the Metroplex."
            />
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 md:mt-12">
              {GALLERY_TILES.map((tile, index) => (
                <Reveal key={tile.title} delay={index * 0.05}>
                  <figure className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
                    <div className="absolute inset-0 grid grid-cols-2" aria-hidden="true">
                      <div style={{ backgroundImage: tile.before }} />
                      <div style={{ backgroundImage: tile.after }} />
                    </div>
                    <div
                      aria-hidden="true"
                      className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-white/70"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-slate-950/70 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                      Before
                    </span>
                    <span className="absolute right-3 top-3 rounded-full bg-amber-400 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-950">
                      After
                    </span>
                    <svg
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-8 w-full opacity-25"
                      viewBox="0 0 200 46"
                      preserveAspectRatio="none"
                    >
                      <path
                        d="M4 42 46 14l42 28M96 42l44-32 44 32"
                        fill="none"
                        stroke="#fff"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-transparent px-4 pb-3.5 pt-12">
                      <p className="text-sm font-bold text-white [font-family:var(--font-ns-display)]">
                        {tile.title}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-300">
                        {tile.city}, TX
                      </p>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Reviews */}
        <section id="reviews" className="scroll-mt-24 bg-slate-50">
          <div className="mx-auto w-full max-w-6xl px-4 py-16 md:py-24">
            <SectionIntro
              eyebrow="Homeowner reviews"
              title="Neighbors who’d hire us twice"
              copy="Illustrative reviews written for this design concept — the layout your real customer stories would live in."
            />
            <div className="mt-10 grid gap-5 md:mt-12 md:grid-cols-3">
              {REVIEWS.map((review, index) => (
                <Reveal key={review.name} delay={index * 0.07}>
                  <blockquote className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <Stars />
                    <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                    <footer className="mt-5 border-t border-slate-100 pt-4">
                      <p className="text-sm font-bold text-slate-900">
                        {review.name}
                      </p>
                      <p className="text-xs text-slate-500">{review.city}, TX</p>
                    </footer>
                  </blockquote>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Service areas */}
        <section id="areas" className="scroll-mt-24 bg-white">
          <div className="mx-auto w-full max-w-6xl px-4 py-16 md:py-24">
            <SectionIntro
              eyebrow="Service areas"
              title="Proudly serving the Metroplex"
              copy="Headquartered in Fort Worth, on rooftops across Dallas–Fort Worth and the surrounding suburbs."
            />
            <Reveal delay={0.08}>
              <ul className="mt-8 flex flex-wrap gap-2.5 md:mt-10">
                {CITIES.map((city) => (
                  <li
                    key={city}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700"
                  >
                    <MapPin className="h-4 w-4 text-amber-600" aria-hidden="true" />
                    {city}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm text-slate-500">
                Don&apos;t see your city? If you&apos;re within an hour of the
                Metroplex, call{" "}
                <a
                  href={PHONE_TEL}
                  className={`font-semibold text-slate-900 underline decoration-amber-400 underline-offset-4 transition hover:text-amber-700 ${focusRing}`}
                >
                  {PHONE_DISPLAY}
                </a>{" "}
                — chances are we cover you.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Quote form */}
        <section id="contact" className="relative scroll-mt-24 overflow-hidden bg-[#0f172a]">
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(700px 420px at 100% 0%, rgba(245,158,11,0.12), transparent 60%), linear-gradient(180deg, #0f172a 0%, #0b1120 100%)",
            }}
          />
          <div className="relative mx-auto grid w-full max-w-6xl gap-12 px-4 py-16 md:py-24 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
            <div>
              <SectionIntro
                dark
                eyebrow="Free quote"
                title="Let’s look at your roof"
                copy="Tell us what’s going on and we’ll schedule a free inspection — with a written, no-pressure estimate to follow."
              />
              <Reveal delay={0.1}>
                <ul className="mt-8 space-y-4 text-sm text-slate-300">
                  <li className="flex items-start gap-3.5">
                    <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/5 ring-1 ring-white/10">
                      <Phone className="h-4 w-4 text-amber-400" aria-hidden="true" />
                    </span>
                    <span>
                      <a
                        href={PHONE_TEL}
                        className={`block font-semibold text-white transition hover:text-amber-300 ${focusRing}`}
                      >
                        {PHONE_DISPLAY}
                      </a>
                      <span className="text-slate-400">
                        24/7 storm emergency line
                      </span>
                    </span>
                  </li>
                  <li className="flex items-start gap-3.5">
                    <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/5 ring-1 ring-white/10">
                      <Mail className="h-4 w-4 text-amber-400" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block font-semibold text-white">
                        {EMAIL}
                      </span>
                      <span className="text-slate-400">
                        Replies within one business day
                      </span>
                    </span>
                  </li>
                  <li className="flex items-start gap-3.5">
                    <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/5 ring-1 ring-white/10">
                      <MapPin className="h-4 w-4 text-amber-400" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block font-semibold text-white">
                        {ADDRESS}
                      </span>
                      <span className="text-slate-400">
                        Visits by appointment
                      </span>
                    </span>
                  </li>
                  <li className="flex items-start gap-3.5">
                    <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/5 ring-1 ring-white/10">
                      <Clock className="h-4 w-4 text-amber-400" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block font-semibold text-white">
                        Mon–Fri 7:30 AM – 6:00 PM · Sat 8:00 AM – 2:00 PM
                      </span>
                      <span className="text-slate-400">
                        Storm response available around the clock
                      </span>
                    </span>
                  </li>
                </ul>
              </Reveal>
            </div>

            <Reveal delay={0.12}>
              <div
                id="quote"
                className="scroll-mt-24 rounded-2xl border border-white/10 bg-white p-6 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.7)] sm:p-8"
              >
                <h3 className="text-xl font-bold tracking-tight text-slate-900 [font-family:var(--font-ns-display)]">
                  Request your free quote
                </h3>
                <p className="mt-1.5 text-sm text-slate-500">
                  Takes about a minute. No obligation, ever.
                </p>
                <div className="mt-6">
                  <FullQuoteForm />
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#080c16]">
        <div className="mx-auto w-full max-w-6xl px-4 pb-28 pt-14 md:pb-12 md:pt-16">
          <div className="grid gap-10 md:grid-cols-3">
            <div>
              <div className="flex items-center gap-2.5">
                <RoofMark className="h-9 w-9" />
                <span className="text-lg font-bold tracking-tight text-white [font-family:var(--font-ns-display)]">
                  Northstar{" "}
                  <span className="font-semibold text-slate-400">Roofing</span>
                </span>
              </div>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
                Residential and commercial roofing for the Dallas–Fort Worth
                Metroplex. Licensed, insured, and built to outlast the weather.
              </p>
            </div>
            <div>
              <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-slate-300">
                Contact
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-slate-400">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                  {ADDRESS}
                </li>
                <li className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                  <a
                    href={PHONE_TEL}
                    className={`transition hover:text-white ${focusRing}`}
                  >
                    {PHONE_DISPLAY}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                  {EMAIL}
                </li>
              </ul>
            </div>
            <div>
              <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-slate-300">
                Hours
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-slate-400">
                <li className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                  Mon–Fri: 7:30 AM – 6:00 PM
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                  Saturday: 8:00 AM – 2:00 PM
                </li>
                <li className="flex items-start gap-2.5">
                  <CloudLightning className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                  Storm emergency line: 24/7
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-12 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-white/10 pt-6 text-xs text-slate-500">
            <p>
              © 2026 Northstar Roofing — a fictional company. Concept website
              designed &amp; built by Priyanshu Shroti.
            </p>
            <p className="flex items-center gap-5">
              <Link
                href="/#websites"
                className={`-my-1.5 inline-flex min-h-[44px] items-center py-1.5 font-medium text-slate-400 underline decoration-slate-600 underline-offset-4 transition hover:text-white ${focusRing}`}
              >
                Portfolio
              </Link>
              <Link
                href="/#contact"
                className={`-my-1.5 inline-flex min-h-[44px] items-center py-1.5 font-medium text-amber-400 underline decoration-amber-400/40 underline-offset-4 transition hover:text-amber-300 ${focusRing}`}
              >
                Start your project
              </Link>
            </p>
          </div>
        </div>
      </footer>

      {/* Mobile sticky action bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-slate-950/95 backdrop-blur md:hidden">
        <div
          className="mx-auto flex w-full max-w-6xl gap-3 px-4 pt-3"
          style={{ paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom))" }}
        >
          <a
            href={PHONE_TEL}
            className={`inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-lg border border-white/20 text-sm font-semibold text-white transition hover:border-white/40 ${focusRing}`}
          >
            <Phone className="h-4 w-4 text-amber-400" aria-hidden="true" />
            Call
          </a>
          <a
            href="#quote"
            className={`inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-lg bg-amber-400 text-sm font-bold text-slate-950 transition hover:bg-amber-300 ${focusRing}`}
          >
            Free Quote
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
