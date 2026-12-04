import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { WorkIndex } from "@/components/WorkIndex";
import { CATEGORIES, PROJECTS } from "@/data/projects";
import { SITE } from "@/data/site";
import { summarize } from "@/data/types";
import { pageMetadata } from "@/lib/seo";

const TITLE = "Work";
const DESCRIPTION =
  "Everything I've built: a hosting business and its platforms, AI agents with approval gates, WHMCS modules, open source and infrastructure. Each project has its own page.";

export const metadata = pageMetadata({ title: "Work: every project", description: DESCRIPTION, path: "/work" });

export default function WorkPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: TITLE, path: "/work" }]}
        eyebrow={`${PROJECTS.length} projects · ${CATEGORIES.length} groups`}
        title="Everything I've built, and how it works."
        lead={
          <p>
            Products I run, agents with real tools, modules other hosting companies buy, public code and the servers under
            all of it. Each page says what the project is, who it&apos;s for, how it works and the decisions that mattered. For
            the bugs and outages I&apos;ve fixed along the way, see the{" "}
            <Link href="/case-studies" className="link">
              case studies
            </Link>
            .
          </p>
        }
      />
      <div className="page-x py-12 sm:py-16">
        <WorkIndex projects={PROJECTS.map(summarize)} categories={CATEGORIES} />
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Work by Priyanshu Shroti",
          url: `${SITE.url}/work`,
          description: DESCRIPTION,
          mainEntity: {
            "@type": "ItemList",
            itemListElement: PROJECTS.map((p, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: p.name,
              url: `${SITE.url}/work/${p.slug}`,
            })),
          },
        }}
      />
    </>
  );
}
