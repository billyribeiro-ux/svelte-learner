# Student Projects

This folder contains scaffolded projects for each phase of the Svelte course.

## Beginner — Trading Indicators Marketing Site

- **trading-indicators-site/** — SvelteKit marketing site (Module 7)

Students build this in Beginner Project 1. The Intermediate phase upgrades the *same* project with Supabase, Stripe, auth, and dashboards.

### Run

```bash
cd projects/beginner/trading-indicators-site
pnpm install
pnpm dev
```

## Advanced 1 — Real-Time Trading Analytics Platform

- **trading-room/** — SvelteKit frontend (Svelte 5, Threlte, GSAP, Phosphor Icons)
- **trading-room-api/** — Rust backend scaffold (Axum, Tokio); students build it out via Module 18 lessons
- **trading-room-api-solution/** — Complete Module 18 API; reference to verify lessons or run without building from scratch

### Run both

```bash
# Terminal 1: Rust API (port 3000)
# Use solution if you have Postgres; otherwise follow Module 18 lessons to build from scaffold
cd projects/advanced1/trading-room-api-solution  # or trading-room-api
cp .env.example .env  # edit DATABASE_URL for your Postgres
sqlx migrate run     # apply migrations (solution only)
cargo run

# Terminal 2: SvelteKit frontend (port 5173)
cd projects/advanced1/trading-room
pnpm install
pnpm dev
```

## Advanced 2 — 3D Product Configurator

- **configurator/** — SvelteKit frontend (Svelte 5, Threlte, GSAP, Phosphor Icons)
- **configurator-api/** — Rust backend (Axum, Tokio)

### Run both

```bash
# Terminal 1: Rust API (port 3001)
cd projects/advanced2/configurator-api
cargo run

# Terminal 2: SvelteKit frontend (port 5173)
cd projects/advanced2/configurator
pnpm install
pnpm dev
```

## Notes

- These are starter scaffolds. Students build out features by following the course lessons.
- The frontend proxies `/api` to the Rust backend for local development.
- Add `.env` files from `.env.example` when you add database and config.
