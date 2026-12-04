import type { MetadataRoute } from "next";
import { CASE_STUDIES } from "@/data/case-studies";
import { CONCEPTS } from "@/data/concepts";
import { PROJECTS } from "@/data/projects";
import { SITE } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number) => ({
    url: `${SITE.url}${path}`,
    changeFrequency: "monthly" as const,
    priority,
  });
  return [
    page("", 1),
    page("/work", 0.9),
    page("/case-studies", 0.9),
    page("/clients", 0.8),
    page("/about", 0.8),
    ...PROJECTS.map((p) => page(`/work/${p.slug}`, 0.7)),
    ...CASE_STUDIES.map((c) => ({ ...page(`/case-studies/${c.slug}`, 0.7), lastModified: c.date })),
    ...CONCEPTS.map((c) => page(c.href, 0.4)),
  ];
}
