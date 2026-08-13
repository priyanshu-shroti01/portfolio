# Priyanshu Shroti — Portfolio

Personal portfolio and client-acquisition site of **Priyanshu Shroti**, software engineer.

**Live:** https://priyanshu-shroti.vercel.app

## What's inside

- **Engineering portfolio** — selected full-stack, AI/LLM, automation and infrastructure work, grounded in real public repositories.
- **Websites for businesses** — live, clickable concept builds for fictional businesses (roofing company, restaurant, salon) demonstrating client-facing web work. Each concept page carries an explicit "concept website" disclosure — none are presented as real clients.
- **Services, process and contact** — what I build for clients, how the engagement works, and a backend-free enquiry form.

## Stack

- [Next.js 14](https://nextjs.org) (App Router) + React 18 + TypeScript
- Tailwind CSS
- Framer Motion (with full `prefers-reduced-motion` support)
- Three.js + React Three Fiber (lazy-loaded 3D hero scene, desktop only)

## Development

```bash
npm install
npm run dev    # start dev server
npm run build  # production build
npm run lint   # eslint
```

## Structure

```
src/
  app/            # App Router pages (portfolio + /concepts/* demo sites)
  sections/       # Page sections (Hero, About, Skills, BusinessShowcase, …)
  components/     # UI primitives, layout, forms, 3D scene
  data/           # All content as typed data (projects, skills, concepts, …)
  hooks/          # Shared hooks
  lib/            # Motion presets, utilities
```

All content lives in `src/data/` — adding a project, skill, or concept site is a data change, not a UI change.
