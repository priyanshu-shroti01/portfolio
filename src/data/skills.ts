export type SkillGroup = {
  title: string;
  items: string[];
};

/**
 * Grouped tech stack. Reflects tools actually used across the projects and
 * infrastructure work — grouped, not ranked, so nothing implies expert level
 * in every item.
 */
export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Frontend",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "HTML",
      "CSS",
      "Tailwind CSS",
    ],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express", "Python", "FastAPI", "Laravel", "PHP"],
  },
  {
    title: "Databases & Data",
    items: ["MongoDB", "MySQL", "SQLite", "Redis"],
  },
  {
    title: "DevOps & Infrastructure",
    items: [
      "Linux",
      "Docker",
      "Git",
      "GitHub",
      "cPanel",
      "WHM",
      "CloudLinux",
      "LiteSpeed",
      "PM2",
    ],
  },
  {
    title: "AI & Automation",
    items: [
      "LLM Applications",
      "AI Agents",
      "n8n",
      "Workflow Automation",
      "API Integrations",
    ],
  },
];
