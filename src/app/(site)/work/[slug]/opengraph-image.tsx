import { CATEGORIES, PROJECTS, getProject } from "@/data/projects";
import { OG_SIZE, OG_TYPE, ogImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_TYPE;
export const alt = "A project by Priyanshu Shroti";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProject((await params).slug)!;
  return ogImage({
    kicker: CATEGORIES.find((c) => c.id === p.category)?.label ?? "Work",
    title: p.name,
    subtitle: p.tagline.length > 150 ? `${p.tagline.slice(0, 147).replace(/\s+\S*$/, "")}…` : p.tagline,
    chips: p.stack.slice(0, 4),
  });
}
