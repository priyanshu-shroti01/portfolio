import type { Project } from "../types";
export { CATEGORIES, categoryLabel } from "../categories";
import { AI } from "./ai";
import { INFRASTRUCTURE } from "./infrastructure";
import { OPEN_SOURCE } from "./open-source";
import { PRODUCTS } from "./products";
import { WHMCS_MODULES } from "./whmcs";

export const PROJECTS: Project[] = [...PRODUCTS, ...AI, ...WHMCS_MODULES, ...OPEN_SOURCE, ...INFRASTRUCTURE];

export function getProject(slug: string) {
  return PROJECTS.find((p) => p.slug === slug);
}

/** The selection shown on the home page, in this order. */
export const FEATURED = [
  "ai-operations-console",
  "shroti-host",
  "washroti",
  "upi-qr-auto-confirm",
  "license-server",
  "cpanel-repair",
  "video-studio",
  "whatsapp-manager",
]
  .map((slug) => getProject(slug))
  .filter((p): p is Project => Boolean(p));
