import { OG_SIZE, OG_TYPE, ogImage } from "@/lib/og";
import { PROJECTS } from "@/data/projects";

export const alt = "Work by Priyanshu Shroti: every project, grouped by products, AI, WHMCS modules, open source and infrastructure.";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default function Image() {
  return ogImage({
    kicker: `Work · ${PROJECTS.length} projects`,
    title: "Everything I've built, and how it works.",
    chips: ["Products", "AI and automation", "WHMCS modules", "Open source"],
  });
}
