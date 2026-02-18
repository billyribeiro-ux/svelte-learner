# Svelte 5 / SvelteKit Course — Advanced Phase 2 Master Curriculum

> **Scope**: Module 24 (Configurator Architecture) → Module 29 (Quote and Backend) — Immersive 3D Product Configurator
> **Prerequisite**: Intermediate phase complete; Advanced 1 recommended for Rust familiarity
> **Target Audience**: Students who want to build Porsche/Audi-style configurators and virtual showrooms
> **End Goal**: Student can build a production-grade 3D product configurator with GSAP camera animation, cascading options, and a Rust backend
> **Tech Stack**: SvelteKit 2, Svelte 5, Threlte, GSAP, Tailwind, Phosphor Icons, Rust (Axum, Tokio, SQLx)
> **Real-life use cases**: Automotive configurators, real estate tours, B2B machinery catalogs

---

## Vision

The Advanced 2 phase builds an **Immersive 3D Product Configurator**—a virtual showroom where users select variants (trim, color, options) and see a 3D model update in real time. Students learn GLTF loading, material/color swaps, GSAP camera fly-throughs, `$derived` for cascading options, and a Rust backend for products, pricing rules, and quotes.

**Teaching philosophy**: Every file, line, and command is explained. Students finish understanding 3D performance (LOD, frustum culling), accessibility (reduced-motion, keyboard nav), and production deployment.

---

## Tech Stack

| Area | Choice | Rationale |
|------|--------|-----------|
| Frontend | SvelteKit 2, Svelte 5 | Runes, snippets, view transitions |
| 3D | Threlte, @threlte/gltf | Declarative 3D; GLB loading, LOD |
| Animation | GSAP, ScrollTrigger | Camera fly-through, object animation |
| Styling | Tailwind, Phosphor Icons | Utility-first; consistent icons |
| Backend | Rust, Axum, Tokio, SQLx | Products, variants, options, quote API |

---

## Pedagogical Principles

1. **Line-by-line explanations** — Every non-trivial code block has "What each line does"
2. **pnpm and cargo** — All commands use pnpm and cargo
3. **Git checkpoints** — Every lesson ends with explicit `git add`, `git commit -m "..."` 
4. **Svelte 5 only** — `$props()`, `$state`, `$derived`, `$effect`, `{@render children()}`
5. **Accessibility** — prefers-reduced-motion, keyboard nav, ARIA

---

## Prerequisites Checklist

- Intermediate phase complete
- Advanced 1 helpful for Rust backend patterns
- Basic 3D/Three.js concepts optional but useful

---

## Module 24: Product Configurator Architecture (5 lessons)

**Goal**: Monorepo setup, product schema (variants, options, pricing rules), REST API, SvelteKit data loading.

| Lesson | Slug | Title |
|--------|------|-------|
| 24.1 | monorepo-setup | Monorepo and Project Setup |
| 24.2 | product-schema | Product Schema |
| 24.3 | rest-api-products | REST API: Products and Options |
| 24.4 | rest-api-quote | REST API: Quote |
| 24.5 | sveltekit-data-loading | SvelteKit Data Loading |

---

## Module 25: Threlte 3D Scene (6 lessons)

**Goal**: Scene, camera, lighting; GLTF loading; material/color swaps; LOD; HDRI; `$state`-driven model updates.

| Lesson | Slug | Title |
|--------|------|-------|
| 25.1 | scene-camera-lighting | Scene, Camera, Lighting |
| 25.2 | gltf-loading | GLTF Loading |
| 25.3 | material-color-swaps | Material and Color Swaps |
| 25.4 | lod-texture-streaming | LOD and Texture Streaming |
| 25.5 | hdri-environment | HDRI Environment |
| 25.6 | state-driven-model-updates | $state-Driven Model Updates |

---

## Module 26: GSAP Camera and Object Animation (5 lessons)

**Goal**: Camera fly-through; object animation (doors, wheels); ScrollTrigger scroll-to-explore; timeline sequencing; interactive hotspots.

| Lesson | Slug | Title |
|--------|------|-------|
| 26.1 | camera-flythrough | Camera Fly-Through |
| 26.2 | object-animation | Object Animation (Doors, Wheels) |
| 26.3 | scrolltrigger-scroll-explore | ScrollTrigger Scroll-to-Explore |
| 26.4 | timeline-sequencing | Timeline Sequencing |
| 26.5 | interactive-hotspots | Interactive Hotspots |

---

## Module 27: Configuration UX (5 lessons)

**Goal**: `$derived` for cascading options; `animate:flip` for option cards; URL state sync; shareable config links; form persistence.

| Lesson | Slug | Title |
|--------|------|-------|
| 27.1 | derived-cascading-options | $derived for Cascading Options |
| 27.2 | animate-flip-option-cards | animate:flip for Option Cards |
| 27.3 | url-state-sync | URL State Sync |
| 27.4 | shareable-config-links | Shareable Config Links |
| 27.5 | form-persistence | Form Persistence |

---

## Module 28: Performance and Accessibility (4 lessons)

**Goal**: Model LOD, frustum culling; reduced-motion fallbacks; keyboard navigation, ARIA; Lighthouse audit, bundle splitting.

| Lesson | Slug | Title |
|--------|------|-------|
| 28.1 | model-lod-frustum | Model LOD and Frustum Culling |
| 28.2 | reduced-motion-fallbacks | Reduced-Motion Fallbacks |
| 28.3 | keyboard-aria | Keyboard Navigation and ARIA |
| 28.4 | lighthouse-bundle-splitting | Lighthouse Audit and Bundle Splitting |

---

## Module 29: Quote and Backend Integration (5 lessons)

**Goal**: Quote validation; pricing rules engine; PDF/summary; E2E tests; Docker and deployment.

| Lesson | Slug | Title |
|--------|------|-------|
| 29.1 | quote-validation | Quote Endpoint Validation |
| 29.2 | pricing-rules-engine | Pricing Rules Engine |
| 29.3 | pdf-summary-generation | PDF or Summary Generation |
| 29.4 | e2e-tests | End-to-End Tests |
| 29.5 | docker-deployment | Docker and Deployment |

---

## Key Commands Reference

```bash
# Init configurator
pnpm create svelte@latest configurator
cd configurator && pnpm add @threlte/core @threlte/extras @threlte/gltf gsap @phosphor-icons/svelte

# Init Rust API
mkdir configurator-api && cd configurator-api
cargo init && cargo add axum tokio sqlx serde serde_json tracing

# Git (every lesson)
git init && git add . && git commit -m "Init configurator monorepo"
```
