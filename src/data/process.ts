import type { LucideIcon } from "lucide-react";
import {
  Smartphone,
  Zap,
  Search,
  Accessibility,
  Target,
  Wrench,
  Palette,
  PackageCheck,
} from "lucide-react";

export type ProcessStep = {
  number: string;
  title: string;
  description: string;
};

/** The four-step client process — reassures business owners it's structured. */
export const PROCESS: ProcessStep[] = [
  {
    number: "01",
    title: "Discover",
    description:
      "Understand the business, the audience and the goals before anything is designed.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "Create the visual direction and user experience, reviewed with you before build.",
  },
  {
    number: "03",
    title: "Build",
    description:
      "Develop the responsive, production-grade website or application.",
  },
  {
    number: "04",
    title: "Launch",
    description:
      "Deploy, optimize and hand over the finished product — with support if you want it.",
  },
];

export type Benefit = {
  label: string;
  icon: LucideIcon;
};

/** "Built for results" — how every project is built, not invented outcomes. */
export const BENEFITS: Benefit[] = [
  { label: "Mobile-first", icon: Smartphone },
  { label: "Fast loading", icon: Zap },
  { label: "SEO-friendly", icon: Search },
  { label: "Accessible", icon: Accessibility },
  { label: "Conversion-focused", icon: Target },
  { label: "Easy to maintain", icon: Wrench },
  { label: "Modern design", icon: Palette },
  { label: "Production-ready", icon: PackageCheck },
];
