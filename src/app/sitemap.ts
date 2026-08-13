import type { MetadataRoute } from "next";
import { CONCEPTS } from "@/data/concepts";
import { SITE } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE.url,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...CONCEPTS.map((concept) => ({
      url: `${SITE.url}${concept.href}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
