"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import {
  CalendarDays,
  Car,
  Clock,
  Droplets,
  Gem,
  Mail,
  MapPin,
  MessageCircle,
  Palette,
  Phone,
  Scissors,
  Sparkles,
  Star,
} from "lucide-react";
import { BookingForm } from "./BookingForm";
import { CrescentMark, HeroMoon, MoonPhases, Ornament, TileArcs } from "./art";

/* ---------------------------------- tokens --------------------------------- */

const SERIF = "[font-family:var(--font-luna-serif),Georgia,serif]";

const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9d4a5c]";

const BTN_PRIMARY = `inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#33222e] px-7 text-sm font-medium tracking-wide text-[#faf6f1] transition-colors hover:bg-[#4a3448] ${FOCUS}`;

const BTN_GHOST = `inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#33222e]/25 px-7 text-sm font-medium tracking-wide text-[#33222e] transition-colors hover:border-[#9d4a5c] hover:text-[#9d4a5c] ${FOCUS}`;

const CONTAINER = "mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8";

/* ----------------------------------- data ---------------------------------- */

const NAV_LINKS: ReadonlyArray<{ label: string; href: string }> = [
  { label: "Services", href: "#services" },
  { label: "Pricing", href: "#pricing" },
  { label: "Team", href: "#team" },
  { label: "Reviews", href: "#reviews" },
  { label: "Visit", href: "#visit" },
];

interface PriceItem {
  name: string;
  detail: string;
  price: string;
}

interface PriceGroup {
  title: string;
  icon: LucideIcon;
  blurb: string;
  items: PriceItem[];
}

const PRICE_GROUPS: PriceGroup[] = [
  {
    title: "Hair",
    icon: Scissors,
    blurb: "Cuts and finishes shaped to how you actually wear your hair.",
    items: [
      { name: "Signature Cut & Finish", detail: "Consult, precision cut, wash & style", price: "from $85" },
      { name: "Luxe Blowout & Style", detail: "Humidity-proof polish for Miami nights", price: "from $65" },
      { name: "Curl Cut & Definition", detail: "Dry-cut technique for curls & coils", price: "from $95" },
      { name: "Bridal & Event Styling", detail: "Trials, updos & on-location finishes", price: "from $150" },
    ],
  },
  {
    title: "Color",
    icon: Palette,
    blurb: "Dimensional, lived-in color that grows out as gracefully as it starts.",
    items: [
      { name: "Dimensional Balayage", detail: "Hand-painted, gloss & finish included", price: "from $220" },
      { name: "Full Foil Highlight", detail: "Brightness from root to ends", price: "from $185" },
      { name: "Root Retouch", detail: "Seamless single-process refresh", price: "from $95" },
      { name: "Glaze & Gloss", detail: "Tone, shine & softness in 30 minutes", price: "from $60" },
      { name: "Color Correction", detail: "Priced after an in-person consult", price: "by consult" },
    ],
  },
  {
    title: "Treatments",
    icon: Droplets,
    blurb: "Restorative rituals for hair that lives in salt, sun and humidity.",
    items: [
      { name: "Keratin Smoothing", detail: "Weeks of frizz-free, wearable smoothness", price: "from $240" },
      { name: "Bond-Repair Ritual", detail: "In-salon rebuild for stressed strands", price: "from $65" },
      { name: "Scalp Renewal & Massage", detail: "Exfoliating, circulation-boosting reset", price: "from $75" },
      { name: "Deep-Conditioning Masque", detail: "Steam-assisted moisture infusion", price: "from $55" },
    ],
  },
  {
    title: "Beauty",
    icon: Sparkles,
    blurb: "Finishing touches — brows, lashes and glow to match the hair.",
    items: [
      { name: "Brow Shaping & Tint", detail: "Mapped, shaped & softly tinted", price: "from $45" },
      { name: "Lash Lift & Tint", detail: "Low-maintenance lift, no extensions", price: "from $85" },
      { name: "Signature Event Makeup", detail: "Camera-ready, skin-first artistry", price: "from $95" },
      { name: "Radiance Facial", detail: "Cleanse, exfoliate, massage & mask", price: "from $110" },
    ],
  },
];

interface Feature {
  title: string;
  copy: string;
  icon: LucideIcon;
}

const FEATURES: Feature[] = [
  {
    title: "Consultation first",
    icon: MessageCircle,
    copy: "Every appointment opens with an unhurried consultation — inspiration photos, hair history, honest recommendations — so we agree on the destination before a single snip.",
  },
  {
    title: "Premium products only",
    icon: Gem,
    copy: "Our backbar carries salon-grade color, bond-repair and finishing lines chosen for Miami heat and humidity — and we’ll tell you exactly what we used and why.",
  },
  {
    title: "Unhurried by design",
    icon: Clock,
    copy: "We book fewer chairs per hour than most salons, so your stylist’s attention stays exactly where it belongs: on one head of hair. Yours.",
  },
];

interface Stylist {
  name: string;
  role: string;
  specialty: string;
  gradient: string;
}

const TEAM: Stylist[] = [
  {
    name: "Marisol",
    role: "Master Colorist",
    specialty: "Balayage, lived-in blondes & color correction",
    gradient: "from-[#f4d8cf] to-[#e5b9c1]",
  },
  {
    name: "Elena",
    role: "Cutting Specialist",
    specialty: "Precision bobs, soft layers & razor work",
    gradient: "from-[#efe0cd] to-[#dcc3a8]",
  },
  {
    name: "Camille",
    role: "Texture Specialist",
    specialty: "Curl cuts, silk press & healthy-hair plans",
    gradient: "from-[#e8d8e2] to-[#cfb4c9]",
  },
  {
    name: "Sofia",
    role: "Bridal & Beauty",
    specialty: "Event styling, makeup & lash artistry",
    gradient: "from-[#f2dcd2] to-[#ddb8ab]",
  },
];

interface Tile {
  label: string;
  sublabel: string;
  tileClass: string;
  textClass: string;
  arcClass: string;
  span: string;
}

const TILES: Tile[] = [
  {
    label: "Honey Balayage",
    sublabel: "Color story No. 01",
    tileClass: "bg-gradient-to-br from-[#f2d3b3] via-[#e9bd94] to-[#d9a179]",
    textClass: "text-[#4a2e1c]",
    arcClass: "text-[#4a2e1c]",
    span: "md:row-span-2",
  },
  {
    label: "Glass Gloss",
    sublabel: "Shine ritual",
    tileClass: "bg-gradient-to-br from-[#f6dcd6] via-[#eec4c4] to-[#dfa5ad]",
    textClass: "text-[#5c2733]",
    arcClass: "text-[#5c2733]",
    span: "",
  },
  {
    label: "Bridal Updo",
    sublabel: "Event styling",
    tileClass: "bg-gradient-to-br from-[#e9dce8] via-[#d8c2d6] to-[#bf9fc0]",
    textClass: "text-[#3f2440]",
    arcClass: "text-[#3f2440]",
    span: "",
  },
  {
    label: "Lived-in Blonde",
    sublabel: "Color story No. 02",
    tileClass: "bg-gradient-to-br from-[#f6ead3] via-[#eed9b4] to-[#ddc094]",
    textClass: "text-[#54401f]",
    arcClass: "text-[#54401f]",
    span: "md:col-span-2",
  },
  {
    label: "Silk Press",
    sublabel: "Texture ritual",
    tileClass: "bg-gradient-to-br from-[#4a3348] via-[#3a2837] to-[#241823]",
    textClass: "text-[#f3e7e2]",
    arcClass: "text-[#f3e7e2]",
    span: "",
  },
  {
    label: "Editorial Waves",
    sublabel: "Finish work",
    tileClass: "bg-gradient-to-br from-[#f0cfc7] via-[#e2ada6] to-[#c98b93]",
    textClass: "text-[#4d1f28]",
    arcClass: "text-[#4d1f28]",
    span: "",
  },
  {
    label: "Studio Light",
    sublabel: "The space",
    tileClass: "bg-gradient-to-br from-[#fdf8f2] via-[#f4e8da] to-[#e7d3c0]",
    textClass: "text-[#5c4a55]",
    arcClass: "text-[#b1596b]",
    span: "md:col-span-2",
  },
];

interface Review {
  name: string;
  service: string;
  quote: string;
}

const REVIEWS: Review[] = [
  {
    name: "Camila R.",
    service: "Dimensional Balayage",
    quote:
      "Marisol took me from box-dye brunette to the softest honey balayage without wrecking my hair. Three people at work asked for the studio’s name by Friday.",
  },
  {
    name: "Whitney S.",
    service: "Cut & Blowout",
    quote:
      "The consultation is the real thing — photos, honest advice, an actual plan. Nobody rushed me out of the chair, and the blowout survived four days of Miami humidity.",
  },
  {
    name: "Ariana M.",
    service: "Bridal Styling",
    quote:
      "I booked a bridal trial and left in happy tears. On the wedding day my updo outlasted the ceremony, the dancing and a ten-minute downpour on the terrace.",
  },
];

const HOURS: ReadonlyArray<{ days: string; time: string }> = [
  { days: "Tuesday – Friday", time: "9:00 AM – 7:00 PM" },
  { days: "Saturday", time: "9:00 AM – 5:00 PM" },
  { days: "Sunday & Monday", time: "Closed" },
];

/* --------------------------------- helpers --------------------------------- */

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
      className={className}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#9d4a5c]">
      {children}
    </p>
  );
}

function SectionHeading({
  eyebrow,
  title,
  titleId,
  lead,
  center = false,
}: {
  eyebrow: string;
  title: string;
  titleId?: string;
  lead?: string;
  center?: boolean;
}) {
  return (
    <Reveal className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 id={titleId} className={`${SERIF} mt-3 text-4xl text-[#33222e] sm:text-5xl`}>
        {title}
      </h2>
      {center ? (
        <Ornament className="mx-auto mt-5 h-3 w-28 text-[#9d4a5c]" />
      ) : (
        <Ornament className="mt-5 h-3 w-28 text-[#9d4a5c]" />
      )}
      {lead ? (
        <p className="mt-4 text-base leading-relaxed text-[#6d5a66]">{lead}</p>
      ) : null}
    </Reveal>
  );
}

function StarRow() {
  return (
    <div className="flex items-center gap-1 text-[#a9741f]">
      <span className="sr-only">Rated 5 out of 5 stars</span>
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
      ))}
    </div>
  );
}

/* ----------------------------------- page ---------------------------------- */

export default function LunaStudioPage() {
  return (
    <div id="top">
      {/* 1 — Concept disclosure bar */}
      <div className="bg-[#1c1420] text-[#d6cad3]">
        <div className={`${CONTAINER} flex flex-wrap items-center justify-between gap-x-4 text-xs`}>
          <p className="py-3">
            Concept website — fictional business, designed &amp; built by
            Priyanshu Shroti
          </p>
          <div className="flex items-center gap-5">
            <Link
              href="/#websites"
              className={`inline-flex min-h-[44px] items-center underline-offset-4 transition-colors hover:text-white hover:underline ${FOCUS}`}
            >
              Portfolio
            </Link>
            <Link
              href="/#contact"
              className={`inline-flex min-h-[44px] items-center font-medium text-[#e6a9b4] underline-offset-4 transition-colors hover:text-white hover:underline ${FOCUS}`}
            >
              Start your project
            </Link>
          </div>
        </div>
      </div>

      {/* 2 — Sticky header */}
      <header className="sticky top-0 z-40 border-b border-[#eadfd2] bg-[#faf6f1]/90 backdrop-blur">
        <div className={`${CONTAINER} flex h-16 items-center justify-between gap-3`}>
          <a
            href="#top"
            className={`flex min-h-[44px] items-center gap-2.5 text-[#33222e] ${FOCUS}`}
          >
            <CrescentMark className="h-7 w-7 text-[#b1596b]" />
            <span className={`${SERIF} text-2xl tracking-wide`}>
              Luna <span className="italic text-[#9d4a5c]">Studio</span>
            </span>
          </a>
          <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`inline-flex min-h-[44px] items-center text-sm text-[#5c4a55] transition-colors hover:text-[#9d4a5c] ${FOCUS}`}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a href="#book" className={`${BTN_PRIMARY} !min-h-[44px] !px-5`}>
            <span className="hidden sm:inline">Book an Appointment</span>
            <span className="sm:hidden">Book</span>
          </a>
        </div>
      </header>

      <main>
        {/* 3 — Hero */}
        <section className="relative overflow-hidden" aria-labelledby="hero-title">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-[-14rem] h-[30rem] w-[30rem] rounded-full bg-[#f3d3cb]/70 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[-10rem] left-[-12rem] h-[26rem] w-[26rem] rounded-full bg-[#ead9ec]/60 blur-3xl"
          />
          <HeroMoon className="pointer-events-none absolute -right-24 top-1/2 hidden w-[min(560px,50vw)] -translate-y-1/2 md:block" />

          <div className={`${CONTAINER} relative pb-24 pt-16 md:pb-32 md:pt-24`}>
            <div className="max-w-2xl">
              <motion.div
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                <Eyebrow>Hair &amp; Beauty Studio · Coral Way, Miami</Eyebrow>
                <h1
                  id="hero-title"
                  className={`${SERIF} mt-5 text-5xl leading-[1.04] text-[#33222e] sm:text-6xl md:text-7xl`}
                >
                  Beauty, in a<br />
                  <span className="italic text-[#9d4a5c]">softer light.</span>
                </h1>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-[#6d5a66] sm:text-lg">
                  Luna Studio is a boutique hair &amp; beauty atelier on Coral
                  Way — considered color, precision cuts and glow-giving
                  rituals, delivered at a deliberately unhurried pace.
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="mt-9 flex flex-wrap items-center gap-4"
              >
                <a href="#book" className={BTN_PRIMARY}>
                  Book an Appointment
                </a>
                <a href="#services" className={BTN_GHOST}>
                  View Services
                </a>
              </motion.div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.35 }}
                className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3"
              >
                <MoonPhases className="h-7 w-56 text-[#b1596b]" />
                <p className="text-xs uppercase tracking-[0.2em] text-[#8a7482]">
                  Consultations always complimentary
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 4 — Services & pricing */}
        <section
          id="services"
          aria-labelledby="services-title"
          className="scroll-mt-24 border-t border-[#eadfd2] bg-[#f6efe7]"
        >
          <div className={`${CONTAINER} py-20 md:py-28`}>
            <SectionHeading
              center
              eyebrow="Services &amp; Pricing"
              title="The menu"
              titleId="services-title"
              lead="Transparent starting prices for every service. Your exact quote follows a complimentary consultation — never a surprise at checkout."
            />
            <div
              id="pricing"
              className="mt-14 grid scroll-mt-24 gap-6 md:grid-cols-2"
            >
              {PRICE_GROUPS.map((group, index) => (
                <Reveal key={group.title} delay={index * 0.07} className="h-full">
                  <article className="h-full rounded-3xl border border-[#e6d8ca] bg-[#fdfaf6] p-7 sm:p-8">
                    <div className="flex items-center gap-4">
                      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#f3dcd6] text-[#9d4a5c]">
                        <group.icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className={`${SERIF} text-3xl text-[#33222e]`}>
                          {group.title}
                        </h3>
                      </div>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#7a6572]">
                      {group.blurb}
                    </p>
                    <ul className="mt-5 divide-y divide-[#efe3d6]">
                      {group.items.map((item) => (
                        <li key={item.name} className="py-3.5">
                          <div className="flex items-baseline gap-3">
                            <span className="text-sm font-medium text-[#33222e]">
                              {item.name}
                            </span>
                            <span
                              aria-hidden="true"
                              className="flex-1 border-b border-dotted border-[#d8c5b6]"
                            />
                            <span className="whitespace-nowrap text-sm font-semibold text-[#9d4a5c]">
                              {item.price}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-[#8a7482]">
                            {item.detail}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              ))}
            </div>
            <Reveal className="mt-8">
              <p className="mx-auto max-w-2xl text-center text-xs leading-relaxed text-[#8a7482]">
                Starting prices reflect our newest artists; senior stylists and
                extra-long or high-density hair may add time and cost — we
                always confirm your quote before we begin.
              </p>
            </Reveal>
          </div>
        </section>

        {/* 5 — Signature experience strip */}
        <section
          aria-labelledby="signature-title"
          className="bg-[#2a1c29] text-[#efe4ea]"
        >
          <div className={`${CONTAINER} py-20 md:py-24`}>
            <Reveal className="mx-auto max-w-2xl text-center">
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#dd9daa]">
                The Luna Signature
              </p>
              <h2
                id="signature-title"
                className={`${SERIF} mt-3 text-4xl text-[#f8f1ec] sm:text-5xl`}
              >
                Slow beauty, taken seriously
              </h2>
              <MoonPhases className="mx-auto mt-6 h-6 w-48 text-[#dd9daa]" />
            </Reveal>
            <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-0 md:divide-x md:divide-white/10">
              {FEATURES.map((feature, index) => (
                <Reveal key={feature.title} delay={index * 0.1} className="md:px-8">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#dd9daa]/40 text-[#dd9daa]">
                    <feature.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className={`${SERIF} mt-4 text-2xl text-[#f8f1ec]`}>
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#c8b6c2]">
                    {feature.copy}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 6 — Team */}
        <section
          id="team"
          aria-labelledby="team-title"
          className="scroll-mt-24"
        >
          <div className={`${CONTAINER} py-20 md:py-28`}>
            <SectionHeading
              center
              eyebrow="The Team"
              title="Four chairs, four artists"
              titleId="team-title"
              lead="Small on purpose. Every stylist at Luna trains continuously and takes a limited book, so the person who consults you is the person who finishes you."
            />
            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {TEAM.map((stylist, index) => (
                <Reveal key={stylist.name} delay={index * 0.08} className="h-full">
                  <article className="h-full rounded-3xl border border-[#e6d8ca] bg-[#fdfaf6] p-7 text-center">
                    <div className="mx-auto w-fit rounded-full border border-[#e0cfc0] p-1.5">
                      <div
                        aria-hidden="true"
                        className={`flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br ${stylist.gradient} ${SERIF} text-4xl italic text-[#5a3242]`}
                      >
                        {stylist.name.charAt(0)}
                      </div>
                    </div>
                    <h3 className={`${SERIF} mt-5 text-3xl text-[#33222e]`}>
                      {stylist.name}
                    </h3>
                    <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9d4a5c]">
                      {stylist.role}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#7a6572]">
                      {stylist.specialty}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 7 — Gallery */}
        <section
          aria-labelledby="gallery-title"
          className="border-t border-[#eadfd2] bg-[#f6efe7]"
        >
          <div className={`${CONTAINER} py-20 md:py-28`}>
            <SectionHeading
              center
              eyebrow="The Studio Book"
              title="Moods we keep coming back to"
              titleId="gallery-title"
              lead="A palette study from the chair — the tones, finishes and light we chase in every appointment."
            />
            <Reveal className="mt-14">
              <div className="grid auto-rows-[150px] grid-cols-2 gap-3 sm:gap-4 md:auto-rows-[170px] md:grid-cols-4">
                {TILES.map((tile) => (
                  <figure
                    key={tile.label}
                    className={`relative overflow-hidden rounded-2xl ${tile.tileClass} ${tile.span}`}
                  >
                    <TileArcs
                      className={`absolute inset-0 h-full w-full ${tile.arcClass}`}
                    />
                    <figcaption
                      className={`absolute bottom-0 left-0 p-4 ${tile.textClass}`}
                    >
                      <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] opacity-80">
                        {tile.sublabel}
                      </span>
                      <span className={`${SERIF} mt-0.5 block text-xl leading-tight`}>
                        {tile.label}
                      </span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* 8 — Reviews */}
        <section
          id="reviews"
          aria-labelledby="reviews-title"
          className="scroll-mt-24"
        >
          <div className={`${CONTAINER} py-20 md:py-28`}>
            <SectionHeading
              center
              eyebrow="Kind Words"
              title="What guests keep saying"
              titleId="reviews-title"
            />
            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {REVIEWS.map((review, index) => (
                <Reveal key={review.name} delay={index * 0.1} className="h-full">
                  <figure className="flex h-full flex-col rounded-3xl border border-[#e6d8ca] bg-[#fdfaf6] p-7">
                    <StarRow />
                    <blockquote className="mt-4 flex-1">
                      <p className="text-sm leading-relaxed text-[#5c4a55]">
                        {`“${review.quote}”`}
                      </p>
                    </blockquote>
                    <figcaption className="mt-5 border-t border-[#efe3d6] pt-4">
                      <span className={`${SERIF} block text-xl text-[#33222e]`}>
                        {review.name}
                      </span>
                      <span className="mt-0.5 block text-xs uppercase tracking-[0.16em] text-[#9d4a5c]">
                        {review.service}
                      </span>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 9 — Booking */}
        <section
          id="book"
          aria-labelledby="book-title"
          className="scroll-mt-24 border-t border-[#eadfd2] bg-[#f6efe7]"
        >
          <div className={`${CONTAINER} py-20 md:py-28`}>
            <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
              <Reveal>
                <Eyebrow>Book an Appointment</Eyebrow>
                <h2
                  id="book-title"
                  className={`${SERIF} mt-3 text-4xl text-[#33222e] sm:text-5xl`}
                >
                  Save your seat under the moon
                </h2>
                <Ornament className="mt-5 h-3 w-28 text-[#9d4a5c]" />
                <p className="mt-4 max-w-md text-base leading-relaxed text-[#6d5a66]">
                  Tell us the service and the day, and our front desk will call
                  to match you with the right artist and confirm your time. New
                  guests, please arrive ten minutes early for your
                  consultation.
                </p>
                <ul className="mt-8 space-y-4">
                  <li className="flex items-center gap-3.5">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f3dcd6] text-[#9d4a5c]">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="text-sm text-[#5c4a55]">
                      Prefer to call? <span className="font-medium text-[#33222e]">(555) 014-7726</span>
                    </span>
                  </li>
                  <li className="flex items-center gap-3.5">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f3dcd6] text-[#9d4a5c]">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="text-sm text-[#5c4a55]">
                      Email <span className="font-medium text-[#33222e]">hello@lunastudio.example</span>
                    </span>
                  </li>
                  <li className="flex items-center gap-3.5">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f3dcd6] text-[#9d4a5c]">
                      <CalendarDays className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="text-sm text-[#5c4a55]">
                      Books open <span className="font-medium text-[#33222e]">30 days in advance</span>
                    </span>
                  </li>
                </ul>
              </Reveal>
              <Reveal delay={0.12}>
                <BookingForm />
              </Reveal>
            </div>
          </div>
        </section>

        {/* 10 — Visit */}
        <section
          id="visit"
          aria-labelledby="visit-title"
          className="scroll-mt-24"
        >
          <div className={`${CONTAINER} py-20 md:py-28`}>
            <SectionHeading
              center
              eyebrow="Visit"
              title="Find us on Coral Way"
              titleId="visit-title"
              lead="A quiet second-floor studio above the courtyard atrium — you’ll smell the neroli before you see the door."
            />
            <div className="mt-14 grid gap-6 md:grid-cols-3">
              <Reveal className="h-full">
                <article className="h-full rounded-3xl border border-[#e6d8ca] bg-[#fdfaf6] p-7">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#f3dcd6] text-[#9d4a5c]">
                    <Clock className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className={`${SERIF} mt-4 text-2xl text-[#33222e]`}>Hours</h3>
                  <ul className="mt-4 space-y-3">
                    {HOURS.map((row) => (
                      <li
                        key={row.days}
                        className="flex items-baseline justify-between gap-3 text-sm"
                      >
                        <span className="text-[#5c4a55]">{row.days}</span>
                        <span className="whitespace-nowrap font-medium text-[#33222e]">
                          {row.time}
                        </span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
              <Reveal delay={0.08} className="h-full">
                <article className="h-full rounded-3xl border border-[#e6d8ca] bg-[#fdfaf6] p-7">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#f3dcd6] text-[#9d4a5c]">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className={`${SERIF} mt-4 text-2xl text-[#33222e]`}>Address</h3>
                  <p className="mt-4 text-sm leading-relaxed text-[#5c4a55]">
                    <span className="font-medium text-[#33222e]">
                      1180 Coral Way, Miami, FL
                    </span>
                    <br />
                    Suite 204, above the atrium courtyard
                  </p>
                  <p className="mt-4 flex items-start gap-2.5 text-sm leading-relaxed text-[#7a6572]">
                    <Car className="mt-0.5 h-4 w-4 shrink-0 text-[#9d4a5c]" aria-hidden="true" />
                    <span>
                      Validated parking in the lot behind the building, plus
                      metered street parking along Coral Way.
                    </span>
                  </p>
                </article>
              </Reveal>
              <Reveal delay={0.16} className="h-full">
                <article className="h-full rounded-3xl border border-[#e6d8ca] bg-[#fdfaf6] p-7">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#f3dcd6] text-[#9d4a5c]">
                    <Sparkles className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className={`${SERIF} mt-4 text-2xl text-[#33222e]`}>
                    Good to know
                  </h3>
                  <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#5c4a55]">
                    <li>Cafecito, sparkling water &amp; herbal tea on the house.</li>
                    <li>Running late? Call us — we hold chairs for 15 minutes.</li>
                    <li>Quiet appointments available on request.</li>
                  </ul>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      {/* 11 — Footer */}
      <footer className="bg-[#241823] pb-28 text-[#c8b6c2] md:pb-12">
        <div className={`${CONTAINER} pt-14`}>
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="flex items-center gap-2.5 text-[#f8f1ec]">
              <CrescentMark className="h-7 w-7 text-[#dd9daa]" />
              <span className={`${SERIF} text-2xl tracking-wide`}>
                Luna <span className="italic text-[#dd9daa]">Studio</span>
              </span>
            </div>
            <MoonPhases className="h-6 w-48 text-[#dd9daa]" />
          </div>
          <div className="mt-10 grid gap-10 border-t border-white/10 pt-10 md:grid-cols-3">
            <p className="max-w-xs text-sm leading-relaxed">
              A boutique hair &amp; beauty studio on Coral Way — slow
              appointments, serious craft, softer light.
            </p>
            <nav aria-label="Footer" className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={`inline-flex min-h-[44px] w-fit items-center text-sm transition-colors hover:text-white ${FOCUS}`}
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="text-sm leading-relaxed">
              <p className="font-medium text-[#f8f1ec]">1180 Coral Way, Miami, FL</p>
              <p className="mt-2">(555) 014-7726</p>
              <p className="mt-1">hello@lunastudio.example</p>
            </div>
          </div>
          <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 py-8 text-xs md:flex-row md:items-center">
            <p className="max-w-xl leading-relaxed">
              Luna Studio is a fictional business. This page is a website
              concept designed &amp; built by Priyanshu Shroti — no real salon,
              customers or reviews are represented.
            </p>
            <div className="flex items-center gap-5">
              <Link
                href="/#websites"
                className={`inline-flex min-h-[44px] items-center underline-offset-4 transition-colors hover:text-white hover:underline ${FOCUS}`}
              >
                Portfolio
              </Link>
              <Link
                href="/#contact"
                className={`inline-flex min-h-[44px] items-center font-medium text-[#e6a9b4] underline-offset-4 transition-colors hover:text-white hover:underline ${FOCUS}`}
              >
                Start your project
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Mobile-only sticky booking bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#eadfd2] bg-[#faf6f1]/95 p-3 backdrop-blur md:hidden">
        <a href="#book" className={`${BTN_PRIMARY} w-full`}>
          Book an Appointment
        </a>
      </div>
    </div>
  );
}
