import { EDUCATION, RECOGNITION } from "@/data/about";
import { SITE } from "@/data/site";

/** JSON-LD for the person behind the site, used on the home and about pages. */
export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE.url}/#person`,
  name: SITE.name,
  url: SITE.url,
  email: `mailto:${SITE.email}`,
  jobTitle: "Full-stack and backend engineer",
  description: SITE.description,
  nationality: { "@type": "Country", name: "India" },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "GD Goenka University",
    address: { "@type": "PostalAddress", addressLocality: "Gurugram", addressCountry: "IN" },
  },
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    credentialCategory: "degree",
    name: EDUCATION.degree,
  },
  award: RECOGNITION.map((r) => `${r.title} (${r.detail})`),
  knowsAbout: [
    "Full-stack development",
    "Backend engineering",
    "Next.js",
    "TypeScript",
    "PHP",
    "Python",
    "WHMCS",
    "Payment integrations",
    "Linux servers",
    "AI agents",
  ],
  sameAs: [SITE.github, SITE.linkedin, "https://shrotihost.in/about/priyanshu-shroti"],
};
