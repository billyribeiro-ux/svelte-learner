# Svelte 5 & SvelteKit Course Platform

Learn Svelte 5 and SvelteKit from scratch — from absolute beginner to deploying your first professional marketing site.

## Tech Stack

- **SvelteKit 5** — Full-stack framework
- **Svelte 5** — Runes, snippets, modern reactivity
- **TypeScript** — Strict mode
- **pnpm** — Package manager
- **Vercel** — Deployment (adapter included)

## Getting Started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:5173](http://localhost:5173).

## Project Structure

- `src/routes/` — Pages and API routes
- `src/lib/components/` — Reusable components (CodeBlock, TerminalBlock, Sidebar, etc.)
- `src/lib/data/curriculum.ts` — Navigation and lesson metadata
- `content/beginner/` — Markdown lesson content per module

## Features

- **56 lessons** across 8 modules (Module 0–7)
- **Progress tracking** — localStorage (per-lesson completion)
- **Dark/light/system theme** — Respects `prefers-color-scheme`
- **Responsive layout** — Sidebar, breadcrumbs, next/prev navigation
- **Code & terminal blocks** — Copy buttons, syntax awareness
- **SEO** — Meta tags, sitemap.xml, robots.txt, E-E-A-T author signals

## Curriculum

| Module | Title |
|--------|-------|
| 0 | Before You Write Code |
| 1 | HTML — The Structure of the Web |
| 2 | CSS — Making Things Look Good |
| 3 | JavaScript — Making Things Interactive |
| 4 | TypeScript — JavaScript with Guardrails |
| 5 | Svelte 5 — The Framework |
| 6 | SvelteKit — The Full Framework |
| 7 | Project 1 — Trading Indicators Marketing Site |

## Deployment

```bash
pnpm build
```

Deploy the `.svelte-kit/output` or connect to Vercel/Cloudflare for automatic deployments.
