import type { Category } from "./types";

export const CATEGORIES: { id: Category; label: string; blurb: string }[] = [
  {
    id: "products",
    label: "Products and platforms",
    blurb: "A hosting business and the platforms under it: website, billing portal, licensing and a WhatsApp platform.",
  },
  {
    id: "ai",
    label: "AI and automation",
    blurb: "Agents with real tools and approval gates, the gateway they run on, and local-first AI tools.",
  },
  {
    id: "whmcs",
    label: "WHMCS modules",
    blurb: "Payment, messaging and sales modules sold to other hosting companies.",
  },
  {
    id: "open-source",
    label: "Open source",
    blurb: "Public code you can read, run and check.",
  },
  {
    id: "infrastructure",
    label: "Infrastructure",
    blurb: "Moving, hardening and tuning the servers everything runs on.",
  },
];

export function categoryLabel(id: Category) {
  return CATEGORIES.find((c) => c.id === id)?.label ?? id;
}

