# Priyanshu Shroti: portfolio

The source of **https://priyanshu-shroti.vercel.app**, my portfolio as a full-stack and backend engineer.

The site has two readers, and each gets a path from the first screen:

- **Employers.** I'm looking for a full-time full-stack, backend or applied-AI engineering role. Every project I've built has its own page (what it is, who it's for, how it works, the decisions that mattered) and the case studies show how I find and fix problems in production.
- **Clients.** I take freelance projects: business websites and web apps, WHMCS and WordPress/WooCommerce modules, payment and WhatsApp integrations, automation and AI agents. The clients page covers what I build, how a project runs (scope, build, review, launch, support), the proof, concept work and an inquiry form.

## Pages

| Route | Contents |
|---|---|
| `/` | Who I am, both calls to action, a selection of the strongest work, the rules that repeat across my systems, three case studies, and the two ways to get in touch |
| `/work` | Every project, grouped and filterable: products and platforms, AI and automation, WHMCS modules, open source, infrastructure (the filter is kept in the URL hash, for example `/work#whmcs`) |
| `/work/<slug>` | One page per project: overview, screenshots, how it works, an architecture diagram where it helps, the decisions that mattered, stack, status, links, related case studies and projects |
| `/case-studies` | Real incidents I found and fixed, anonymized |
| `/case-studies/<slug>` | What happened, how I found the cause, the fix, how I verified it, what stops it coming back |
| `/clients` | Services, how a project runs, proof, concept websites, inquiry form |
| `/about` | Background, education, experience, recognition, certifications, tools, contact |
| `/concepts/*` | Three concept websites for **fictional businesses**, labeled as concepts on every page. Their forms send nothing. |

Every page has its own title, description, canonical URL and generated Open Graph image, and JSON-LD where it fits: `Person` and `ProfilePage`, `SoftwareApplication` / `SoftwareSourceCode` / `WebSite` / `CreativeWork` for projects, `Article` for case studies, `CollectionPage` for the indexes and `BreadcrumbList` on inner pages. The sitemap lists every page.

## Content rules

- Every fact comes from the project's code, a public README or a public page linked next to it. There are no client counts, revenue figures, testimonials or ratings, and no numbers a visitor can't check.
- Case studies leave out customers, amounts, ids, server names, addresses and upstream providers.
- Private systems are shown with diagrams, or with screenshots of demo or sample data. Screenshots of public pages were taken for this site and checked for personal data before use.

## Stack

- [Next.js 16](https://nextjs.org) (App Router, every page statically generated) with React 19 and TypeScript
- Tailwind CSS 3, light and dark themes from CSS variables, one accent color (`#00C7B7`)
- Three.js with React Three Fiber for the hero scene. It is a separate chunk, loaded only on screens 1024 px and wider, only when the visitor hasn't asked for reduced motion, and only once the browser is idle. It stops rendering when the hero is off screen.
- Architecture diagrams are HTML, not images, so they follow the theme, reflow on phones and read as text to screen readers.
- Framer Motion, used only by the concept sites
- `next/og` for the Open Graph images

## Development

```bash
npm install
npm run dev        # development server
npm run build      # production build
npm run lint       # ESLint
npm run typecheck  # TypeScript
```

Node.js 20.9 or newer.

## Structure

```
src/
  app/
    (site)/       home, work, case studies, clients and about, with their Open Graph images
    concepts/     the three concept websites
    sitemap.ts, robots.ts, opengraph-image.tsx
  components/     header, cards, work filter, architecture diagram, page header and breadcrumbs, media, inquiry form, hero scene
  sections/       home page hero, approach and the footer
  data/
    projects/     one file per group: products, ai, whmcs, open-source, infrastructure
    case-studies.ts, principles.ts, clients.ts, about.ts, concepts.ts, site.ts
  lib/            Open Graph card, page metadata, JSON-LD helpers
public/
  work/           screenshots used on project pages
  concepts/       screenshots of the concept sites
```

All copy lives in `src/data/`. Adding a project is one entry in the right file under `src/data/projects/`; its page, card, Open Graph image and sitemap entry follow from it.

## Deploys

Vercel's GitHub integration deploys `main` to production and every other branch to a preview URL.

## License

The code is © Priyanshu Shroti. Screenshots show my own products, or demo data from my own store pages.
