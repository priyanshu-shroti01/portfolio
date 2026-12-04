import { CaseStudyCard } from "@/components/Cards";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { CASE_STUDIES } from "@/data/case-studies";
import { SITE } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

const DESCRIPTION =
  "Real incidents I found and fixed in production: forged payment callbacks, a remote code execution, currency bugs, root escalations, outages and identity mix-ups. Each one written up: symptom, cause, fix, verification, prevention.";

export const metadata = pageMetadata({ title: "Case studies", description: DESCRIPTION, path: "/case-studies" });

export default function CaseStudiesPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Case studies", path: "/case-studies" }]}
        eyebrow={`${CASE_STUDIES.length} write-ups · anonymized`}
        title="Real incidents I found and fixed."
        lead={
          <p>
            Each one is a short engineering note: what went wrong, how I found the cause, the fix, how I checked it, and
            what changed so it can&apos;t come back. Customers, amounts, server names and providers are left out on purpose.
          </p>
        }
      />
      <div className="page-x py-12 sm:py-16">
        <ul className="grid gap-4 md:grid-cols-2">
          {CASE_STUDIES.map((c) => (
            <li key={c.slug}>
              <CaseStudyCard study={c} headingLevel={2} />
            </li>
          ))}
        </ul>
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Case studies by Priyanshu Shroti",
          url: `${SITE.url}/case-studies`,
          description: DESCRIPTION,
          mainEntity: {
            "@type": "ItemList",
            itemListElement: CASE_STUDIES.map((c, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: c.title,
              url: `${SITE.url}/case-studies/${c.slug}`,
            })),
          },
        }}
      />
    </>
  );
}
