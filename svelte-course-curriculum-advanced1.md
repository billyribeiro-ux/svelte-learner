# Svelte 5 / SvelteKit Course — Advanced Phase 1 Master Curriculum

> **Scope**: Module 18 (Rust Backend) → Module 23 (Observability) — Real-Time Trading Analytics Platform
> **Prerequisite**: Intermediate phase complete (SaaS with auth, payments, dashboard)
> **Target Audience**: Students who want to build production-grade real-time dashboards with a Rust backend
> **End Goal**: Student can build a Bloomberg Terminal-style trading analytics platform with WebSockets, 3D charts, GSAP, and a decoupled Rust API
> **Tech Stack**: SvelteKit 2, Svelte 5 (runes), Threlte (Three.js), GSAP, Tailwind, Phosphor Icons, Rust (Axum, Tokio, SQLx)
> **Future Phases**: Advanced 2 (3D Product Configurator) covers a different domain

---

## Vision

The Advanced 1 phase builds a **greenfield project**: a Real-Time Trading Analytics Platform (Trading Room). Students learn to pair a SvelteKit frontend with a decoupled Rust backend (Axum + Tokio + SQLx), implement WebSocket real-time feeds, 3D charts with Threlte, and GSAP-driven UX. Every lesson includes **line-by-line explanations** so students understand *why*, not just *what*.

**Teaching philosophy**: This is a course. Every file, every line of code, and every terminal command is explained. Students finish understanding Principal Engineer patterns: architecture, observability, testing, and deployment.

---

## Tech Stack

| Area | Choice | Rationale |
|------|--------|-----------|
| Frontend | SvelteKit 2, Svelte 5 | Runes, snippets, view transitions; maximum Svelte 5 API |
| 3D | Threlte (Three.js) | Declarative 3D in Svelte; OrbitControls, geometry |
| Animation | GSAP + ScrollTrigger | Timeline, scroll-driven UI, camera fly-throughs |
| Styling | Tailwind, Phosphor Icons | Utility-first CSS; consistent icon set |
| Backend | Rust, Axum, Tokio, SQLx | Production-grade API; async, type-safe, fast |
| Real-time | WebSocket (tokio-tungstenite) | Price streams, broadcast pattern |
| Database | PostgreSQL | Timeseries OHLCV, watchlists, via SQLx |

---

## Pedagogical Principles

1. **Line-by-line explanations** — Every non-trivial code block has "What each line does"
2. **pnpm and cargo** — All commands use pnpm (not npm) and cargo
3. **Git checkpoints** — Every lesson ends with explicit `git add`, `git commit -m "..."` 
4. **Svelte 5 only** — No `export let`, no `<slot />`; use `$props()`, `{@render children()}`, `$state`, `$derived`, `$effect`
5. **Rust idioms** — Extractors, `?`, `#[tracing::instrument]`, async patterns explained

---

## Prerequisites Checklist

- Intermediate phase complete: auth, Stripe, Supabase, dashboard
- Basic Rust familiarity recommended (or willingness to learn alongside)
- PostgreSQL installed locally or via Docker

---

## Module 18: Rust Backend Foundation (6 lessons)

**Goal**: Students have a working Rust API serving symbols, OHLCV, and watchlist. CORS, health check, and error handling in place.

| Lesson | Slug | Title |
|--------|------|-------|
| 18.1 | rust-project-setup | Rust Project Setup |
| 18.2 | sqlx-setup-migrations | SQLx Setup and Migrations |
| 18.3 | rest-api-symbols-ohlcv | REST API: Symbols and OHLCV |
| 18.4 | rest-api-watchlist | REST API: Watchlist |
| 18.5 | cors-error-handling | CORS and Error Handling |
| 18.6 | health-check-config | Health Check and Config |

---

## Module 19: WebSocket Real-Time Layer (5 lessons)

**Goal**: Axum WebSocket server with message protocol, broadcast via Tokio channels. Svelte client with `$effect` lifecycle and reconnection.

| Lesson | Slug | Title |
|--------|------|-------|
| 19.1 | axum-websocket-handler | Axum WebSocket Handler |
| 19.2 | websocket-message-protocol | Message Protocol |
| 19.3 | broadcast-tokio-channels | Broadcast with Tokio Channels |
| 19.4 | svelte-websocket-client | Svelte WebSocket Client with $effect |
| 19.5 | reconnection-backoff | Reconnection with Exponential Backoff |

---

## Module 20: Advanced Svelte 5 Patterns (5 lessons)

**Goal**: `$effect` for GSAP/ScrollTrigger with teardown; `animate:flip` for sortable lists; transitions; View Transitions API; `tick()` for chart interpolation.

| Lesson | Slug | Title |
|--------|------|-------|
| 20.1 | effect-gsap-scrolltrigger | $effect for GSAP and ScrollTrigger |
| 20.2 | animate-flip-sortable-watchlist | animate:flip for Sortable Watchlist |
| 20.3 | transitions-fly-fade | transition:fly and transition:fade |
| 20.4 | view-transitions-api | View Transitions API |
| 20.5 | tick-chart-interpolation | tick() for Chart Interpolation |

---

## Module 21: 3D Charts with Threlte (5 lessons)

**Goal**: Threlte scene, 3D candlesticks, volume surface, `$state`-driven updates, GSAP camera fly-through.

| Lesson | Slug | Title |
|--------|------|-------|
| 21.1 | threlte-scene-setup | Threlte Scene Setup |
| 21.2 | candlestick-geometry | 3D Candlestick Geometry |
| 21.3 | volume-surface | Volume Surface |
| 21.4 | state-driven-updates | $state-Driven Updates |
| 21.5 | gsap-camera-flythrough | GSAP Camera Fly-Through |

---

## Module 22: GSAP and Scroll-Driven UI (4 lessons)

**Goal**: ScrollTrigger pinning, scrubbed timeline, `prefers-reduced-motion`, performance (will-change, contain).

| Lesson | Slug | Title |
|--------|------|-------|
| 22.1 | scrolltrigger-pinning | ScrollTrigger Pinning |
| 22.2 | scrubbed-timeline | Scrubbed Timeline |
| 22.3 | prefers-reduced-motion | prefers-reduced-motion |
| 22.4 | performance-will-change | Performance: will-change and contain |

---

## Module 23: Observability and Production (5 lessons)

**Goal**: Structured logging (tracing), health/metrics, integration tests, Docker Compose, deployment.

| Lesson | Slug | Title |
|--------|------|-------|
| 23.1 | structured-logging | Structured Logging (tracing) |
| 23.2 | health-metrics | Health and Metrics |
| 23.3 | integration-tests | Integration Tests |
| 23.4 | docker-compose | Docker Compose |
| 23.5 | deployment | Deployment |

---

## Key Commands Reference

```bash
# Init Rust backend
cd trading-room-api && cargo init
cargo add axum tokio -F full
cargo add sqlx -F runtime-tokio -F postgres
cargo add tokio-tungstenite serde serde_json tracing tracing-subscriber

# Init SvelteKit frontend
pnpm create svelte@latest trading-room
cd trading-room && pnpm add gsap @threlte/core @threlte/extras @phosphor-icons/svelte

# Git (every lesson)
git checkout -b advanced1-module-18
git add . && git commit -m "Descriptive message"
```
