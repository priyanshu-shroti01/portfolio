export type ConceptSite = {
  slug: string;
  name: string;
  industry: string;
  description: string;
  features: string[];
  stack: string[];
  href: string;
  desktopShot: string;
  mobileShot: string;
  /** Label shown in the mock browser address bar. */
  frameUrl: string;
};

/**
 * Business website concepts — original demo builds for FICTIONAL businesses,
 * created to show what I can ship for a real one. Every concept page carries
 * its own "concept website" disclosure; nothing here is presented as a client.
 */
export const CONCEPTS: ConceptSite[] = [
  {
    slug: "northstar-roofing",
    name: "Northstar Roofing",
    industry: "Roofing & Exteriors",
    description:
      "A lead-generation site for a roofing company — quote-first layout, storm-damage funnel, reviews, service areas, and a mobile call bar built for homeowners on their phones.",
    features: [
      "Quote request funnel",
      "Storm damage section",
      "Reviews & service areas",
      "Mobile click-to-call bar",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    href: "/concepts/northstar-roofing",
    desktopShot: "/concepts/northstar-roofing-desktop.png",
    mobileShot: "/concepts/northstar-roofing-mobile.png",
    frameUrl: "concepts/northstar-roofing",
  },
  {
    slug: "ember-oak",
    name: "Ember & Oak",
    industry: "Restaurant & Hospitality",
    description:
      "An atmospheric restaurant site — full menu, story, gallery, hours and a reservation flow, designed editorial-first for diners deciding on their phones.",
    features: [
      "Full menu system",
      "Reservation flow",
      "Hours & location",
      "Mobile booking CTA",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    href: "/concepts/ember-oak",
    desktopShot: "/concepts/ember-oak-desktop.png",
    mobileShot: "/concepts/ember-oak-mobile.png",
    frameUrl: "concepts/ember-oak",
  },
  {
    slug: "luna-studio",
    name: "Luna Studio",
    industry: "Salon & Beauty",
    description:
      "A boutique salon site — services with transparent pricing, team profiles, reviews and an appointment booking flow with a soft, premium visual identity.",
    features: [
      "Services & pricing",
      "Team profiles",
      "Booking flow",
      "Reviews",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    href: "/concepts/luna-studio",
    desktopShot: "/concepts/luna-studio-desktop.png",
    mobileShot: "/concepts/luna-studio-mobile.png",
    frameUrl: "concepts/luna-studio",
  },
];
