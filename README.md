# Priyanshu Shroti: portfolio

The source of **https://priyanshu-shroti.vercel.app**, my portfolio as a full-stack and backend engineer.

The site has two readers, and each gets a path from the first screen:

- **Employers.** I'm looking for a full-time full-stack, backend or applied-AI engineering role. The site shows six things I designed and built, each with a live page or public code, what it does, how it works and the engineering decision that mattered most: approval gates, fixed tool catalogues, smoke-gated blue/green deploys, signed licenses and on-chain payment checks.
- **Clients.** I take freelance projects: business websites and web apps, WHMCS and WordPress/WooCommerce modules, payment and WhatsApp integrations, automation and AI agents. The client section covers what I build, how a project runs (scope, build, review, launch, support), the proof, and an enquiry form.

## What's on the page

| Section | Contents |
|---|---|
| Hero | Who I am, and two paths: "Hiring an engineer?" and "Need something built?" |
| Builds | AI operations console, Video Studio, Shroti Host, WHMCS modules, Voice Agent, cPanel ownership and permissions repair, plus smaller open source |
| Approach | The rules that repeat across the builds, and where each one runs |
| For clients | Services, how a project runs, proof, and concept work |
| About | Background, education, recognition, certifications, tools |
| Contact | Email for roles; an enquiry form for projects |

The concept websites under `/concepts/*` are for **fictional businesses**. They sit below the real builds, are labelled as concepts on the home page and on every concept page, and their forms send nothing.

Every fact on the site comes from a public README or a public page linked next to it. There are no client counts, revenue figures, testimonials or ratings.

## Stack

- [Next.js 16](https://nextjs.org) (App Router, static output) with React 19 and TypeScript
- Tailwind CSS 3, light and dark themes from CSS variables, one accent color (`#00C7B7`)
- Three.js with React Three Fiber for the hero scene. It is a separate chunk, loaded only on screens 1024 px and wider, only when the visitor hasn't asked for reduced motion, and only once the browser is idle. It stops rendering when the hero is off screen.
- Framer Motion, used only by the concept sites
- `next/og` for the Open Graph image, JSON-LD `Person` data, a sitemap and robots.txt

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
  app/          layout, home page, Open Graph image, sitemap, robots, concept sites
  sections/     home page sections: Hero, Builds, Approach, Clients, About, Contact, Footer
  components/   header, theme toggle, enquiry form, build media, hero scene
  data/         all copy as typed data: builds, client services, background, concepts
public/
  work/         screenshots and the Video Studio clip used in the build write-ups
  concepts/     screenshots of the concept sites
```

Copy lives in `src/data/`, so adding a build or changing a service is a data change.

## Deploys

Vercel's GitHub integration deploys `main` to production and every other branch to a preview URL.

## License

The code is © Priyanshu Shroti. Screenshots of Shroti Host, the AI team page, Video Studio and Voice Agent show my own products.
