"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Flame, MapPin, Phone, Mail, Clock } from "lucide-react";
import { Grain, FirelightPanel, MapPanel } from "./art";
import ReserveForm from "./ReserveForm";

/* ---------------------------------- data ---------------------------------- */

interface MenuItem {
  name: string;
  desc: string;
  price: string;
}

interface MenuGroup {
  title: string;
  items: MenuItem[];
}

const MENU: MenuGroup[] = [
  {
    title: "Starters",
    items: [
      {
        name: "Embered Gulf Oysters",
        desc: "Smoked chile butter, charred lemon, toasted sourdough crumb",
        price: "19",
      },
      {
        name: "Burrata & Charred Peach",
        desc: "Fredericksburg peaches, hot honey, basil, grilled levain",
        price: "16",
      },
      {
        name: "Crispy Brisket Croquettes",
        desc: "Pimento aioli, bread-and-butter jalapeños",
        price: "14",
      },
      {
        name: "Coal-Roasted Beets",
        desc: "Whipped goat cheese, pecan dukkah, aged sherry",
        price: "13",
      },
      {
        name: "Hill Country Quail",
        desc: "Chile-agave glaze, buttermilk ranch, pickled shallot",
        price: "17",
      },
    ],
  },
  {
    title: "Wood-Fired Mains",
    items: [
      {
        name: "44 Farms Ribeye",
        desc: "16 oz over post oak, smoked bone-marrow butter, grilled onion",
        price: "58",
      },
      {
        name: "Whole Gulf Redfish",
        desc: "On the half shell, salsa verde, blistered lemon",
        price: "39",
      },
      {
        name: "Oak-Smoked Half Chicken",
        desc: "Chile-honey glaze, charred spring onion, pan drippings",
        price: "29",
      },
      {
        name: "Duck-Fat Gnocchi",
        desc: "Fire-roasted hen-of-the-woods, crispy sage, aged parmesan",
        price: "27",
      },
      {
        name: "The Ember Burger",
        desc: "Smashed double, aged cheddar, charred onion jam, tallow fries",
        price: "22",
      },
    ],
  },
  {
    title: "Dessert",
    items: [
      {
        name: "Campfire Chocolate Tart",
        desc: "Burnt marshmallow, smoked salt, graham crust",
        price: "12",
      },
      {
        name: "Wood-Roasted Peach Cobbler",
        desc: "Pecan streusel, vanilla-bean ice cream",
        price: "12",
      },
      {
        name: "Buttermilk Pie",
        desc: "Brûléed top, macerated berries, chantilly",
        price: "11",
      },
      {
        name: "Cast-Iron Cookie",
        desc: "Brown butter, dark chocolate, flaky salt, warm from the hearth",
        price: "10",
      },
    ],
  },
  {
    title: "Bar",
    items: [
      {
        name: "Oak & Ember Old Fashioned",
        desc: "Texas rye, pecan bitters, smoked demerara",
        price: "16",
      },
      {
        name: "Smoke Show",
        desc: "Mezcal, charred pineapple, lime, chile-salt rim",
        price: "15",
      },
      {
        name: "Cedar Row Paloma",
        desc: "Reposado, ruby grapefruit, burnt rosemary",
        price: "14",
      },
      {
        name: "Hill Country Spritz",
        desc: "Texas dry gin, elderflower, cava, garden herbs",
        price: "13",
      },
      {
        name: "Frozen Watermelon Rita",
        desc: "On tap all summer — ask about the float",
        price: "12",
      },
    ],
  },
];

interface GalleryTile {
  caption: string;
  span: string;
  style: React.CSSProperties;
}

const GALLERY: GalleryTile[] = [
  {
    caption: "The hearth at dusk",
    span: "col-span-2 row-span-2",
    style: {
      background:
        "radial-gradient(75% 60% at 50% 100%, rgba(255,158,74,0.55) 0%, rgba(200,90,35,0.28) 40%, rgba(18,12,9,0) 78%), radial-gradient(30% 20% at 50% 104%, rgba(255,220,160,0.6), rgba(18,12,9,0) 100%), linear-gradient(180deg, #0d0806 0%, #1a100a 100%)",
    },
  },
  {
    caption: "Post oak, split daily",
    span: "",
    style: {
      background:
        "repeating-linear-gradient(90deg, #2a1a0e 0px, #2a1a0e 7px, #1d1109 7px, #1d1109 13px, #33200f 13px, #33200f 18px), linear-gradient(180deg, #201308, #150c06)",
      backgroundBlendMode: "overlay, normal",
    },
  },
  {
    caption: "Chef's counter",
    span: "",
    style: {
      background:
        "conic-gradient(from 210deg at 60% 40%, #1a110b, #3a2413, #24150c, #1a110b), radial-gradient(40% 40% at 70% 30%, rgba(242,163,92,0.25), transparent)",
    },
  },
  {
    caption: "Cast iron & coals",
    span: "",
    style: {
      background:
        "radial-gradient(circle at 22% 78%, rgba(255,150,60,0.5) 0 3px, transparent 4px), radial-gradient(circle at 62% 62%, rgba(255,170,80,0.4) 0 2px, transparent 3px), radial-gradient(circle at 82% 84%, rgba(255,140,50,0.45) 0 3px, transparent 4px), radial-gradient(circle at 42% 88%, rgba(255,190,110,0.35) 0 2px, transparent 3px), radial-gradient(70% 55% at 50% 100%, rgba(190,85,30,0.3), transparent 75%), linear-gradient(180deg, #100a07, #170e08)",
    },
  },
  {
    caption: "The wine wall",
    span: "",
    style: {
      background:
        "radial-gradient(36% 30% at 50% 16%, rgba(242,163,92,0.2), transparent 100%), repeating-linear-gradient(90deg, #211510 0px, #211510 9px, #140d08 9px, #140d08 18px)",
    },
  },
  {
    caption: "The back patio",
    span: "col-span-2",
    style: {
      background:
        "radial-gradient(circle at 18% 30%, rgba(255,214,140,0.3) 0 2px, transparent 3px), radial-gradient(circle at 48% 22%, rgba(255,214,140,0.24) 0 2px, transparent 3px), radial-gradient(circle at 78% 34%, rgba(255,214,140,0.3) 0 2px, transparent 3px), linear-gradient(180deg, #241428 0%, #3a1e22 45%, #59301c 78%, #7a4522 100%)",
    },
  },
  {
    caption: "Saturday service",
    span: "",
    style: {
      background:
        "radial-gradient(24% 30% at 28% 62%, rgba(255,190,110,0.4), transparent 100%), radial-gradient(20% 26% at 66% 44%, rgba(255,160,80,0.32), transparent 100%), radial-gradient(18% 22% at 82% 72%, rgba(255,210,150,0.25), transparent 100%), linear-gradient(180deg, #170f0a, #221309)",
    },
  },
  {
    caption: "Mezcal & smoke",
    span: "",
    style: {
      background:
        "linear-gradient(115deg, rgba(245,239,230,0.08) 0%, transparent 30%), radial-gradient(60% 80% at 50% 110%, rgba(214,120,50,0.4), transparent 80%), linear-gradient(180deg, #1b120c, #2c1a0e)",
    },
  },
];

interface HoursRow {
  day: string;
  hours: string;
  closed?: boolean;
}

const HOURS: HoursRow[] = [
  { day: "Monday", hours: "Closed — the fire rests", closed: true },
  { day: "Tuesday – Thursday", hours: "5:00 pm – 10:00 pm" },
  { day: "Friday", hours: "5:00 pm – 11:00 pm" },
  { day: "Saturday", hours: "11:00 am – 11:00 pm" },
  { day: "Sunday", hours: "11:00 am – 9:00 pm" },
];

/* ------------------------------ small pieces ------------------------------ */

const serif = "[font-family:var(--font-fraunces),Georgia,serif]";

const easeOut: [number, number, number, number] = [0.22, 1, 0.36, 1];

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.8, ease: easeOut, delay }}
    >
      {children}
    </motion.div>
  );
}

function Eyebrow({
  children,
  tone = "ember",
}: {
  children: React.ReactNode;
  tone?: "ember" | "copper";
}) {
  return (
    <p
      className={`text-[11px] font-bold uppercase tracking-[0.3em] ${
        tone === "ember" ? "text-[#f2a35c]" : "text-[#9c3f12]"
      }`}
    >
      {children}
    </p>
  );
}

function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`${serif} ${className}`}>
      Ember <span className="italic text-[#e8763a]">&amp;</span> Oak
    </span>
  );
}

/* ---------------------------------- page ---------------------------------- */

export default function EmberOakPage() {
  return (
    <>
      {/* (1) concept disclosure bar */}
      <div className="border-b border-white/10 bg-[#0b0908] text-[#b8af9f]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 px-4 text-[11px] sm:px-6">
          <p className="flex min-h-[44px] items-center py-1">
            Concept website — fictional business, designed &amp; built by
            Priyanshu Shroti
          </p>
          <p className="flex items-center gap-1">
            <Link
              href="/#websites"
              className="inline-flex min-h-[44px] items-center px-2 font-semibold text-[#f5efe6] underline decoration-[#e8763a]/60 underline-offset-4 hover:decoration-[#e8763a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8763a]"
            >
              Portfolio
            </Link>
            <span aria-hidden="true" className="text-[#f5efe6]/30">
              ·
            </span>
            <Link
              href="/#contact"
              className="inline-flex min-h-[44px] items-center px-2 font-semibold text-[#f5efe6] underline decoration-[#e8763a]/60 underline-offset-4 hover:decoration-[#e8763a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8763a]"
            >
              Start your project
            </Link>
          </p>
        </div>
      </div>

      {/* (2) sticky site header */}
      <header className="sticky top-0 z-50 border-b border-[#f5efe6]/10 bg-[#171210]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <a
            href="#top"
            className="flex min-h-[44px] items-center gap-2 text-xl tracking-tight text-[#f5efe6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8763a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#171210]"
          >
            <Flame aria-hidden="true" className="h-5 w-5 text-[#e8763a]" />
            <Wordmark />
          </a>
          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {[
              ["Menu", "#menu"],
              ["Story", "#story"],
              ["Gallery", "#gallery"],
              ["Visit", "#visit"],
            ].map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="inline-flex min-h-[44px] items-center px-3 text-sm text-[#cfc4b4] transition-colors hover:text-[#f5efe6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8763a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#171210]"
              >
                {label}
              </a>
            ))}
          </nav>
          <a
            href="#reserve"
            className="inline-flex h-11 items-center rounded-full bg-[#e8763a] px-4 text-sm font-bold text-[#1a0f08] transition-colors hover:bg-[#f2a35c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5efe6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#171210] sm:px-6"
          >
            Reserve a Table
          </a>
        </div>
      </header>

      <main id="top">
        {/* (3) hero */}
        <section
          aria-label="Welcome"
          className="relative flex min-h-[86vh] items-center overflow-hidden"
        >
          <div aria-hidden="true" className="absolute inset-0">
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(80% 60% at 50% 108%, rgba(214,101,42,0.34) 0%, rgba(120,52,22,0.16) 45%, rgba(23,18,16,0) 78%)",
              }}
            />
            <motion.div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(36% 26% at 50% 112%, rgba(255,178,96,0.4) 0%, rgba(240,130,55,0.14) 55%, rgba(23,18,16,0) 100%)",
              }}
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(90% 55% at 50% -20%, rgba(5,3,2,0.75), rgba(23,18,16,0) 70%)",
              }}
            />
            <Grain opacity={0.05} />
          </div>

          <div className="relative mx-auto w-full max-w-4xl px-4 py-24 text-center sm:px-6 md:py-32">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: easeOut }}
              className="text-[11px] font-bold uppercase tracking-[0.34em] text-[#f2a35c]"
            >
              Wood-Fired Kitchen &amp; Bar · Austin, Texas
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: easeOut, delay: 0.1 }}
              className={`${serif} mx-auto mt-6 max-w-3xl text-balance text-4xl font-medium leading-[1.08] tracking-tight sm:text-5xl md:text-6xl`}
            >
              Cooking with fire, in rhythm with the{" "}
              <span className="italic text-[#f2a35c]">Texas seasons</span>.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: easeOut, delay: 0.22 }}
              className="mx-auto mt-6 max-w-xl text-pretty text-base leading-relaxed text-[#cfc4b4] sm:text-lg"
            >
              Whole animals, market produce, and a nine-foot post-oak hearth in
              South Austin — with cocktails that carry a whisper of smoke and a
              patio built for long evenings.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: easeOut, delay: 0.34 }}
              className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
            >
              <a
                href="#reserve"
                className="inline-flex h-12 w-full max-w-xs items-center justify-center rounded-full bg-[#e8763a] px-8 text-sm font-bold text-[#1a0f08] transition-colors hover:bg-[#f2a35c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5efe6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#171210] sm:w-auto"
              >
                Reserve a Table
              </a>
              <a
                href="#menu"
                className="inline-flex h-12 w-full max-w-xs items-center justify-center rounded-full border border-[#f5efe6]/25 px-8 text-sm font-semibold text-[#f5efe6] transition-colors hover:border-[#e8763a] hover:text-[#f2a35c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8763a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#171210] sm:w-auto"
              >
                View Menu
              </a>
            </motion.div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="mx-auto mt-14 inline-block border-t border-[#f5efe6]/15 pt-4 text-xs uppercase tracking-[0.22em] text-[#a89a88]"
            >
              Dinner Tue–Sun · Weekend brunch · Walk-ins at the bar
            </motion.p>
          </div>
        </section>

        {/* (4) story */}
        <section
          id="story"
          aria-labelledby="story-heading"
          className="scroll-mt-24 border-t border-[#f5efe6]/10"
        >
          <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 py-20 sm:px-6 md:grid-cols-2 md:py-28">
            <Reveal>
              <Eyebrow>Our Story</Eyebrow>
              <h2
                id="story-heading"
                className={`${serif} mt-4 text-balance text-3xl font-medium leading-tight tracking-tight sm:text-4xl`}
              >
                A hearth in the heart of South Austin.
              </h2>
              <p className="mt-6 leading-relaxed text-[#cfc4b4]">
                Ember &amp; Oak began with a simple conviction: that live fire is
                the oldest and most honest way to cook. Chef Marisol Vega built
                the kitchen around a single nine-foot hearth — no gas burners,
                no shortcuts — burning Hill Country post oak that&apos;s split
                and seasoned right behind the restaurant.
              </p>
              <p className="mt-4 leading-relaxed text-[#cfc4b4]">
                The menu is written weekly, sometimes nightly, following what
                Central Texas farms and Gulf boats bring in. What never changes
                is the method: patience, smoke, and salt.
              </p>
              <blockquote
                className={`${serif} mt-8 border-l-2 border-[#e8763a] pl-5 text-lg italic leading-relaxed text-[#f5efe6]`}
              >
                &ldquo;The fire decides when dinner is ready. We just listen.&rdquo;
                <footer className="mt-2 text-xs font-semibold not-italic uppercase tracking-[0.22em] text-[#a89a88] [font-family:var(--font-manrope),sans-serif]">
                  — Chef Marisol Vega
                </footer>
              </blockquote>
              <ul className="mt-8 grid gap-3 border-t border-[#f5efe6]/10 pt-6 text-sm text-[#cfc4b4] sm:grid-cols-3">
                <li className="flex flex-col gap-1">
                  <span className={`${serif} text-2xl text-[#f2a35c]`}>100%</span>
                  post oak, zero gas
                </li>
                <li className="flex flex-col gap-1">
                  <span className={`${serif} text-2xl text-[#f2a35c]`}>Nightly</span>
                  hand-printed menus
                </li>
                <li className="flex flex-col gap-1">
                  <span className={`${serif} text-2xl text-[#f2a35c]`}>18</span>
                  Texas farm partners
                </li>
              </ul>
            </Reveal>
            <Reveal delay={0.12}>
              <FirelightPanel />
            </Reveal>
          </div>
        </section>

        {/* (5) menu — cream editorial break */}
        <section
          id="menu"
          aria-labelledby="menu-heading"
          className="scroll-mt-24 bg-[#f5efe6] text-[#1c1410]"
        >
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
            <Reveal className="mx-auto max-w-2xl text-center">
              <Eyebrow tone="copper">The Menu</Eyebrow>
              <h2
                id="menu-heading"
                className={`${serif} mt-4 text-balance text-3xl font-medium leading-tight tracking-tight sm:text-4xl`}
              >
                From the hearth, nightly.
              </h2>
              <p className="mt-4 text-pretty leading-relaxed text-[#5b4f43]">
                Menus shift with the market — consider this a recent
                evening&apos;s reading. Everything touches the fire at least
                once.
              </p>
            </Reveal>

            <div className="mt-14 grid gap-x-16 gap-y-14 md:grid-cols-2">
              {MENU.map((group, gi) => (
                <Reveal key={group.title} delay={(gi % 2) * 0.1}>
                  <h3
                    className={`${serif} flex items-baseline gap-4 text-2xl font-medium tracking-tight`}
                  >
                    {group.title}
                    <span
                      aria-hidden="true"
                      className="h-px flex-1 bg-[#1c1410]/20"
                    />
                  </h3>
                  <ul className="mt-6 space-y-6">
                    {group.items.map((item) => (
                      <li key={item.name}>
                        <div className="flex items-baseline gap-3">
                          <span className="font-semibold tracking-tight">
                            {item.name}
                          </span>
                          <span
                            aria-hidden="true"
                            className="flex-1 -translate-y-1 border-b border-dotted border-[#1c1410]/30"
                          />
                          <span className="text-sm font-bold text-[#9c3f12]">
                            {item.price}
                          </span>
                        </div>
                        <p className="mt-1 max-w-md text-sm leading-relaxed text-[#5b4f43]">
                          {item.desc}
                        </p>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-16 flex flex-col items-center gap-5 border-t border-[#1c1410]/15 pt-10 text-center">
              <p className="text-sm text-[#5b4f43]">
                Chef&apos;s five-course tasting on Thursdays · Happy hour at the
                bar, Tue–Fri 5–6:30 pm
              </p>
              <a
                href="#reserve"
                className="inline-flex h-12 items-center justify-center rounded-full bg-[#1c1410] px-8 text-sm font-bold text-[#f5efe6] transition-colors hover:bg-[#9c3f12] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9c3f12] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f5efe6]"
              >
                Reserve a Table
              </a>
            </Reveal>
          </div>
        </section>

        {/* (6) gallery */}
        <section
          id="gallery"
          aria-labelledby="gallery-heading"
          className="scroll-mt-24"
        >
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
            <Reveal className="max-w-2xl">
              <Eyebrow>The Room</Eyebrow>
              <h2
                id="gallery-heading"
                className={`${serif} mt-4 text-balance text-3xl font-medium leading-tight tracking-tight sm:text-4xl`}
              >
                Warm light, live fire, low ceilings of cedar.
              </h2>
              <p className="mt-4 text-pretty leading-relaxed text-[#cfc4b4]">
                Impressions of the room — rendered here as light and color
                studies for the concept, standing in for photography.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <ul className="mt-12 grid auto-rows-[130px] grid-cols-2 gap-3 sm:auto-rows-[150px] md:grid-cols-4 md:auto-rows-[168px]">
                {GALLERY.map((tile) => (
                  <li
                    key={tile.caption}
                    className={`group relative overflow-hidden rounded-xl border border-[#f5efe6]/10 ${tile.span}`}
                  >
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      style={tile.style}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0b0705]/85 to-transparent"
                    />
                    <span className="absolute bottom-3 left-4 text-[10px] font-bold uppercase tracking-[0.2em] text-[#f5efe6]/90">
                      {tile.caption}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* (7) hours & location */}
        <section
          id="visit"
          aria-labelledby="visit-heading"
          className="scroll-mt-24 border-t border-[#f5efe6]/10 bg-[#131009]/60"
        >
          <div className="mx-auto grid max-w-6xl gap-14 px-4 py-20 sm:px-6 md:grid-cols-[1.05fr_1fr] md:py-28">
            <Reveal>
              <Eyebrow>Hours &amp; Location</Eyebrow>
              <h2
                id="visit-heading"
                className={`${serif} mt-4 text-balance text-3xl font-medium leading-tight tracking-tight sm:text-4xl`}
              >
                Find the glow on Cedar Row.
              </h2>
              <address className="mt-6 space-y-3 text-sm not-italic text-[#cfc4b4]">
                <p className="flex items-center gap-3">
                  <MapPin aria-hidden="true" className="h-4 w-4 shrink-0 text-[#e8763a]" />
                  214 Cedar Row, Austin, TX 78704
                </p>
                <p className="flex items-center gap-3">
                  <Phone aria-hidden="true" className="h-4 w-4 shrink-0 text-[#e8763a]" />
                  <a
                    href="tel:+15550142214"
                    className="min-h-[44px] inline-flex items-center underline decoration-[#e8763a]/50 underline-offset-4 hover:text-[#f5efe6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8763a]"
                  >
                    (555) 014-2214
                  </a>
                </p>
                <p className="flex items-center gap-3">
                  <Mail aria-hidden="true" className="h-4 w-4 shrink-0 text-[#e8763a]" />
                  <a
                    href="mailto:hello@emberandoak.example"
                    className="min-h-[44px] inline-flex items-center underline decoration-[#e8763a]/50 underline-offset-4 hover:text-[#f5efe6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8763a]"
                  >
                    hello@emberandoak.example
                  </a>
                </p>
              </address>

              <h3 className="mt-10 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-[#a89a88]">
                <Clock aria-hidden="true" className="h-4 w-4 text-[#e8763a]" />
                Hours of Service
              </h3>
              <table className="mt-4 w-full border-collapse text-sm">
                <caption className="sr-only">
                  Weekly hours of service for Ember &amp; Oak
                </caption>
                <tbody>
                  {HOURS.map((row) => (
                    <tr
                      key={row.day}
                      className="border-b border-[#f5efe6]/10 last:border-b-0"
                    >
                      <th
                        scope="row"
                        className="py-3 pr-4 text-left font-semibold text-[#f5efe6]"
                      >
                        {row.day}
                      </th>
                      <td
                        className={`py-3 text-right ${
                          row.closed
                            ? `${serif} italic text-[#a89a88]`
                            : "text-[#cfc4b4]"
                        }`}
                      >
                        {row.hours}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-4 text-xs leading-relaxed text-[#a89a88]">
                Kitchen closes 30 minutes before the room. Weekend brunch from
                11 am, Sat &amp; Sun.
              </p>
            </Reveal>
            <Reveal delay={0.12} className="md:pt-24">
              <MapPanel />
            </Reveal>
          </div>
        </section>

        {/* (8) reservations */}
        <section
          id="reserve"
          aria-labelledby="reserve-heading"
          className="relative scroll-mt-24 overflow-hidden border-t border-[#f5efe6]/10"
        >
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(60% 45% at 85% 110%, rgba(214,101,42,0.18) 0%, rgba(23,18,16,0) 70%)",
            }}
          />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 md:grid-cols-2 md:py-28">
            <Reveal>
              <Eyebrow>Reservations</Eyebrow>
              <h2
                id="reserve-heading"
                className={`${serif} mt-4 text-balance text-3xl font-medium leading-tight tracking-tight sm:text-4xl`}
              >
                Save a seat by the fire.
              </h2>
              <p className="mt-5 max-w-md leading-relaxed text-[#cfc4b4]">
                Tables run 90 minutes; the chef&apos;s counter seats six and
                books fastest. Walk-ins are always welcome at the bar and on
                the patio.
              </p>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#a89a88]">
                Parties of seven or more, private dinners, and full buyouts:
                write to{" "}
                <a
                  href="mailto:events@emberandoak.example"
                  className="underline decoration-[#e8763a]/50 underline-offset-4 hover:text-[#f5efe6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8763a]"
                >
                  events@emberandoak.example
                </a>
                .
              </p>
            </Reveal>
            <Reveal delay={0.12}>
              <ReserveForm />
            </Reveal>
          </div>
        </section>
      </main>

      {/* (9) footer */}
      <footer className="border-t border-[#f5efe6]/10 bg-[#0f0b09] pb-28 md:pb-0">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
            <div>
              <p className="flex items-center gap-2 text-2xl text-[#f5efe6]">
                <Flame aria-hidden="true" className="h-5 w-5 text-[#e8763a]" />
                <Wordmark />
              </p>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#a89a88]">
                Wood-fired kitchen &amp; bar. Post oak, Texas seasons, and long
                evenings on Cedar Row.
              </p>
            </div>
            <div className="text-sm text-[#cfc4b4]">
              <h2 className="text-xs font-bold uppercase tracking-[0.24em] text-[#a89a88]">
                Visit
              </h2>
              <p className="mt-4">214 Cedar Row, Austin, TX 78704</p>
              <p className="mt-2">(555) 014-2214</p>
              <p className="mt-2">hello@emberandoak.example</p>
            </div>
            <div className="text-sm text-[#cfc4b4]">
              <h2 className="text-xs font-bold uppercase tracking-[0.24em] text-[#a89a88]">
                Hours
              </h2>
              <p className="mt-4">Tue–Thu · 5–10 pm</p>
              <p className="mt-2">Fri · 5–11 pm</p>
              <p className="mt-2">Sat 11 am–11 pm · Sun 11 am–9 pm</p>
            </div>
          </div>
          <div className="mt-12 flex flex-col gap-4 border-t border-[#f5efe6]/10 pt-8 text-xs text-[#a89a88] sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-md leading-relaxed">
              Ember &amp; Oak is a fictional restaurant. This concept website was
              designed &amp; built by Priyanshu Shroti — no real business,
              customers, or reservations are represented.
            </p>
            <p className="flex items-center gap-1">
              <Link
                href="/#websites"
                className="inline-flex min-h-[44px] items-center px-2 font-semibold text-[#f5efe6] underline decoration-[#e8763a]/60 underline-offset-4 hover:decoration-[#e8763a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8763a]"
              >
                Portfolio
              </Link>
              <span aria-hidden="true" className="text-[#f5efe6]/30">
                ·
              </span>
              <Link
                href="/#contact"
                className="inline-flex min-h-[44px] items-center px-2 font-semibold text-[#f5efe6] underline decoration-[#e8763a]/60 underline-offset-4 hover:decoration-[#e8763a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8763a]"
              >
                Start your project
              </Link>
            </p>
          </div>
        </div>
      </footer>

      {/* mobile-only sticky reserve bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#f5efe6]/10 bg-[#171210]/95 px-4 pb-[max(env(safe-area-inset-bottom),0.75rem)] pt-3 backdrop-blur-md md:hidden">
        <a
          href="#reserve"
          className="flex h-12 w-full items-center justify-center rounded-full bg-[#e8763a] text-sm font-bold text-[#1a0f08] transition-colors hover:bg-[#f2a35c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5efe6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#171210]"
        >
          Reserve a Table
        </a>
      </div>
    </>
  );
}
