export type Link = { label: string; href: string };

export type Media =
  | {
      kind: "image";
      src: string;
      width: number;
      height: number;
      alt: string;
      /** Address shown in the frame's title bar. */
      frame?: string;
      caption?: string;
    }
  | {
      kind: "loop";
      /** Animated WebP; `still` is shown when the visitor prefers reduced motion. */
      src: string;
      still: string;
      width: number;
      height: number;
      alt: string;
      caption?: string;
    };

export type DiagramNode = { name: string; detail?: string; tone?: "plain" | "accent" | "dashed" | "muted" };

export type Diagram = {
  title: string;
  caption: string;
  layers: { label?: string; nodes: DiagramNode[]; arrow?: string }[];
};

export type Category = "products" | "ai" | "whmcs" | "open-source" | "infrastructure";

export type Decision = { title: string; body: string };

export type Project = {
  slug: string;
  name: string;
  category: Category;
  /** Extra filters this project also appears under on /work. */
  alsoIn?: Category[];
  /** Short status line, for example "In production · code private". */
  status: string;
  /** One sentence for cards and descriptions. */
  tagline: string;
  /** Who it is for. */
  audience: string;
  /** What it is: one or two short paragraphs. */
  overview: string[];
  /** How it works, as short points. */
  how: string[];
  diagram?: Diagram;
  decisions: Decision[];
  /** Optional extra sections, for larger systems with parts worth their own heading. */
  sections?: { title: string; body: string[] }[];
  media: Media[];
  stack: string[];
  links: Link[];
  /** How the code can be seen. */
  code: string;
  /** Related case studies (slugs). */
  caseStudies?: string[];
  /** Related projects (slugs). */
  related?: string[];
  /** Shown in the selection on the home page. */
  featured?: boolean;
  /** schema.org type for the page's structured data. */
  schemaType: "SoftwareApplication" | "WebSite" | "SoftwareSourceCode" | "CreativeWork";
};

export type CaseStudy = {
  slug: string;
  title: string;
  /** One or two sentences: what happened and what changed. */
  dek: string;
  /** Month it happened, for example "September 2026". */
  when: string;
  /** ISO date for structured data. */
  date: string;
  area: string[];
  projects: string[];
  symptom: string[];
  cause: string[];
  fix: string[];
  verified: string[];
  prevention: string[];
  diagram?: Diagram;
  /** One line that sums up the lesson. */
  lesson: string;
};

/** The fields a project card needs. */
export type ProjectSummary = Pick<Project, "slug" | "name" | "category" | "alsoIn" | "status" | "tagline">;

export function summarize(p: Project): ProjectSummary {
  return { slug: p.slug, name: p.name, category: p.category, alsoIn: p.alsoIn, status: p.status, tagline: p.tagline };
}
