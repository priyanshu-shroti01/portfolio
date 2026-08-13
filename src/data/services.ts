import type { LucideIcon } from "lucide-react";
import { Layers, Bot, Server, CloudCog, Workflow } from "lucide-react";

export type Service = {
  title: string;
  description: string;
  icon: LucideIcon;
  points: string[];
};

export const SERVICES: Service[] = [
  {
    title: "Full-Stack Development",
    description:
      "Modern, production-ready web applications — from polished interfaces to the APIs and data models behind them.",
    icon: Layers,
    points: ["React & Next.js", "Typed APIs", "Auth & state"],
  },
  {
    title: "AI & LLM Systems",
    description:
      "AI-powered applications, assistants, and LLM workflows — retrieval, tool use, and automation wired into real products.",
    icon: Bot,
    points: ["LLM apps", "AI agents", "RAG & tooling"],
  },
  {
    title: "Backend Engineering",
    description:
      "APIs, services, databases, authentication, and integrations built to be reliable, secure, and maintainable.",
    icon: Server,
    points: ["REST APIs", "Databases", "Integrations"],
  },
  {
    title: "Infrastructure & Hosting",
    description:
      "Server management, hosting environments, deployment pipelines, and the web infrastructure that keeps systems running.",
    icon: CloudCog,
    points: ["Linux & Docker", "cPanel / WHM", "Deployments"],
  },
  {
    title: "Automation",
    description:
      "Developer and business workflow automation using APIs, scripts, and tools such as n8n — replacing repetitive manual work.",
    icon: Workflow,
    points: ["n8n workflows", "API glue", "Webhooks"],
  },
];
