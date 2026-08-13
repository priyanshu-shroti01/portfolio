export type ExperienceEntry = {
  company: string;
  role: string;
  /** Optional — left empty rather than invented when not known. */
  period?: string;
  location?: string;
  summary: string;
  highlights: string[];
  tags: string[];
};

/**
 * Timeline is data-driven so future roles slot in without touching the UI.
 * Only information supplied as fact is represented — no invented dates,
 * titles, or achievements.
 */
export const EXPERIENCE: ExperienceEntry[] = [
  {
    company: "Ethara.ai",
    role: "Full Stack Software Engineer",
    summary:
      "Full-stack software engineering across modern web systems, with work spanning LLM/model-related features and Python services.",
    highlights: [
      "Build and ship full-stack features across the frontend and backend.",
      "Work on LLM- and model-related functionality within the product.",
      "Develop backend services and tooling in Python.",
      "Contribute to modern web systems and day-to-day engineering workflows.",
    ],
    tags: ["Full-Stack", "LLM / Models", "Python", "Web Systems"],
  },
];
