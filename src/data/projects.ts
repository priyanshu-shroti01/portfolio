export type Project = {
  title: string;
  description: string;
  category: string;
  technologies: string[];
  image?: string;
  images?: string[];
  github?: string;
  live?: string;
  featured?: boolean;
};

/**
 * Featured project set. Content is grounded in the real public repositories
 * on github.com/priyanshu-shroti01 — no metrics, clients, or claims are
 * invented here. Add new entries to this array to grow the section; the UI
 * adapts automatically.
 */
export const PROJECTS: Project[] = [
  {
    title: "TaskFlow",
    category: "Full-Stack SaaS",
    description:
      "Production-ready team task manager built on the MERN stack. JWT authentication, admin/member roles, project and task workflows, a Kanban board, a table view, and a dashboard with progress analytics.",
    technologies: ["React", "Node.js", "Express", "MongoDB", "JWT", "Tailwind CSS"],
    images: [
      "/projects/taskflow-dashboard.png",
      "/projects/taskflow-kanban.png",
      "/projects/taskflow-login.png",
    ],
    github: "https://github.com/priyanshu-shroti01/TaskFlow",
    live: "https://task-flow-sh.netlify.app",
    featured: true,
  },
  {
    title: "Golden Electronics",
    category: "E-Commerce Platform",
    description:
      "Full-stack electronics e-commerce platform in a Turborepo monorepo — a customer storefront, an admin dashboard, and a REST API. Product catalog, cart and checkout, Razorpay/Stripe payments, Redis caching, image uploads, and analytics, containerized with Docker.",
    technologies: ["Next.js", "React", "TypeScript", "Express", "MongoDB", "Redis", "Docker"],
    github: "https://github.com/priyanshu-shroti01/golden-electronics",
    featured: true,
  },
  {
    title: "cPanel Repair File Ownership & Permissions",
    category: "Developer Tooling & Infrastructure",
    description:
      "A production-ready cPanel plugin that lets hosting users safely detect and repair incorrect file ownership and unsafe permissions inside their own account — resolving one of the most common causes of broken-site support tickets without escalation.",
    technologies: ["PHP", "Bash", "cPanel", "Linux"],
    github:
      "https://github.com/priyanshu-shroti01/cpanel-repair-file-ownership-permissions",
  },
  {
    title: "ShrotiHost WhatsApp Manager",
    category: "Automation & Integrations",
    description:
      "A WHMCS automation module that connects hosting operations to WhatsApp — event-driven notifications, invoice reminders, ticket updates, OTP phone verification, and scheduled bulk campaigns, managed from a single dashboard.",
    technologies: ["PHP", "WHMCS", "WhatsApp API", "Automation"],
    github:
      "https://github.com/priyanshu-shroti01/whmcs-whatsapp-notification-module",
  },
  {
    title: "WHMCS Gateway Fees Allocator",
    category: "Backend & Payments",
    description:
      "A WHMCS module for smart payment-gateway fee management and automatic gateway allocation — optimizing payment routing and how transaction fees are handled across a hosting billing system.",
    technologies: ["PHP", "WHMCS", "Payments"],
    github: "https://github.com/priyanshu-shroti01/whmcs-gateway-fees-allocator",
  },
  {
    title: "WordPress WhatsApp Notification",
    category: "Automation & Plugins",
    description:
      "A WordPress plugin that sends automated WhatsApp notifications for key WordPress and WooCommerce events — order updates, confirmations, and status changes — bridging store activity to instant messaging.",
    technologies: ["PHP", "WordPress", "WooCommerce", "WhatsApp API"],
    github:
      "https://github.com/priyanshu-shroti01/wordpress-whatsapp-notification",
  },
];
