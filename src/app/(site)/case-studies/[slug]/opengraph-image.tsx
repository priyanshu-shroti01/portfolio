import { CASE_STUDIES, getCaseStudy } from "@/data/case-studies";
import { OG_SIZE, OG_TYPE, ogImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_TYPE;
export const alt = "A case study by Priyanshu Shroti";

export function generateStaticParams() {
  return CASE_STUDIES.map((c) => ({ slug: c.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const c = getCaseStudy((await params).slug)!;
  return ogImage({
    kicker: `Case study · ${c.when}`,
    title: c.title,
    subtitle: c.lesson,
    chips: c.area,
  });
}
