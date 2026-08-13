import type { LucideIcon } from "lucide-react";
import { Layers, Bot, Server, Workflow, CloudCog } from "lucide-react";

export type Capability = {
  title: string;
  description: string;
  icon: LucideIcon;
  points: string[];
};

/** "What I build" engineering snapshot — compact positioning cards. */
export const WHAT_I_BUILD: Capability[] = [
  {
    title: "Web Applications",
    description: "Modern responsive applications built for real-world use.",
    icon: Layers,
    points: ["React & Next.js", "Typed APIs", "Auth & state"],
  },
  {
    title: "AI Systems",
    description:
      "LLM-powered tools, assistants, automation and intelligent workflows.",
    icon: Bot,
    points: ["LLM apps", "AI agents", "RAG & tooling"],
  },
  {
    title: "Backend Systems",
    description: "APIs, databases, authentication and integrations.",
    icon: Server,
    points: ["REST APIs", "Databases", "Integrations"],
  },
  {
    title: "Automation",
    description:
      "Business and developer workflows connected through APIs and automation.",
    icon: Workflow,
    points: ["n8n workflows", "API glue", "Webhooks"],
  },
  {
    title: "Infrastructure",
    description: "Linux, hosting, deployment and production environments.",
    icon: CloudCog,
    points: ["Linux & Docker", "cPanel / WHM", "Deployments"],
  },
];
