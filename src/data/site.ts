export const SITE = {
  name: "Priyanshu Shroti",
  role: "Full-stack and backend engineer",
  location: "India",
  title: "Priyanshu Shroti: full-stack and backend engineer",
  description:
    "I build production systems end to end: web apps, backend services, payments and billing, the Linux servers underneath, and AI agents with real tools and human approval. Open to full-time roles and freelance projects.",
  url: "https://priyanshu-shroti.vercel.app",
  email: "priyanshushroti@gmail.com",
  github: "https://github.com/priyanshu-shroti01",
  linkedin: "https://www.linkedin.com/in/priyanshu-shroti",
  sourceRepo: "https://github.com/priyanshu-shroti01/portfolio",
  /** Set to a public path (for example "/resume.pdf") once a résumé is added to /public. */
  resumeUrl: "",
} as const;

export const ROLE_MAILTO = `mailto:${SITE.email}?subject=${encodeURIComponent(
  "Engineering role",
)}`;
