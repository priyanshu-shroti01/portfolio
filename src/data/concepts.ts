export type ConceptSite = {
  slug: string;
  name: string;
  industry: string;
  description: string;
  href: string;
  shot: string;
};

/**
 * Concept websites for FICTIONAL businesses, built to show client-facing work.
 * Every concept page carries its own "concept website" disclosure, and none is
 * presented as a client.
 */
export const CONCEPTS: ConceptSite[] = [
  {
    slug: "northstar-roofing",
    name: "Northstar Roofing",
    industry: "Roofing",
    description:
      "A lead-generation site: a quote form above the fold, a storm-damage section, service areas and a click-to-call bar for homeowners on their phones.",
    href: "/concepts/northstar-roofing",
    shot: "/concepts/northstar-roofing.webp",
  },
  {
    slug: "ember-oak",
    name: "Ember & Oak",
    industry: "Restaurant",
    description:
      "An editorial restaurant site with a full menu, the story, hours and location, and a reservation flow built for diners deciding on their phones.",
    href: "/concepts/ember-oak",
    shot: "/concepts/ember-oak.webp",
  },
  {
    slug: "luna-studio",
    name: "Luna Studio",
    industry: "Salon",
    description:
      "A boutique salon site with services and pricing, team profiles and an appointment booking flow, in a soft, quiet visual style.",
    href: "/concepts/luna-studio",
    shot: "/concepts/luna-studio.webp",
  },
];
