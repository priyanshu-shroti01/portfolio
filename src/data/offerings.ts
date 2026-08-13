import type { LucideIcon } from "lucide-react";
import {
  Globe,
  MousePointerClick,
  AppWindow,
  Sparkles,
  Workflow,
  ServerCog,
} from "lucide-react";

export type Offering = {
  title: string;
  description: string;
  icon: LucideIcon;
};

/** Client-facing services — what businesses can hire me to build. */
export const OFFERINGS: Offering[] = [
  {
    title: "Business Websites",
    description:
      "Premium websites for local and global businesses — designed to look credible and bring in enquiries.",
    icon: Globe,
  },
  {
    title: "Landing Pages",
    description:
      "High-converting landing pages for campaigns, products and launches.",
    icon: MousePointerClick,
  },
  {
    title: "Web Applications",
    description:
      "Full-stack applications with modern frontends and reliable backend systems.",
    icon: AppWindow,
  },
  {
    title: "AI Integrations",
    description:
      "AI assistants, LLM workflows and intelligent features built into your product.",
    icon: Sparkles,
  },
  {
    title: "Automation",
    description:
      "API integrations and automated workflows that replace repetitive manual work.",
    icon: Workflow,
  },
  {
    title: "Hosting & Maintenance",
    description:
      "Deployment, hosting, updates and ongoing maintenance — handled end to end.",
    icon: ServerCog,
  },
];

export const PRICING_NOTE =
  "Projects typically start from $499 — every project is quoted on scope, not a fixed menu.";
