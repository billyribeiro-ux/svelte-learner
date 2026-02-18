---
title: Deployment
module: 23
order: 5
concepts:
  - Deploy Rust to Fly.io or Railway
  - Deploy SvelteKit to Vercel
  - Environment variables
---

## Overview

Deploy the Rust API to Fly.io or Railway; deploy the SvelteKit frontend to Vercel. Configure `DATABASE_URL`, `CORS_ORIGIN`, and `VITE_API_URL` (or `PUBLIC_API_URL`) so the frontend talks to the production API.

## Step 1: Deploy API to Fly.io

```bash
cd trading-room-api
fly launch
```

Create `fly.toml` (or let `fly launch` generate it):

```toml
app = "trading-room-api"

[build]

[env]
  PORT = "8080"

[http_service]
  internal_port = 8080
  force_https = true
  auto_stop_machines = true
  auto_start_machines = true
  min_machines_running = 0
  processes = ["app"]

[[vm]]
  memory = "512mb"
```

Add Postgres:

```bash
fly postgres create
fly postgres attach <postgres-app-name>
```

Or use an external Postgres (Neon, Supabase, Railway) and set `DATABASE_URL`:

```bash
fly secrets set DATABASE_URL=postgres://...
fly deploy
```

## Step 2: Deploy API to Railway (Alternative)

```bash
cd trading-room-api
railway init
railway add -d postgres
railway up
```

Set `DATABASE_URL` from the Postgres service. Railway auto-detects Rust and builds from Dockerfile.

## Step 3: Deploy Frontend to Vercel

```bash
cd trading-room
vercel
```

Set environment variables in Vercel dashboard (or `vercel env add`):

- `VITE_API_URL` or `PUBLIC_API_URL` = `https://your-api.fly.dev` (or Railway URL)

Rebuild so the frontend picks up the env var.

## Step 4: Configure CORS

In the Rust API, ensure CORS allows the Vercel frontend origin:

```rust
let cors = CorsLayer::new()
    .allow_origin("https://your-frontend.vercel.app".parse::<HeaderValue>().unwrap())
    .allow_methods([Method::GET, Method::POST])
    .allow_headers(Any);
```

Or use an env var:

```rust
let origin = std::env::var("CORS_ORIGIN").unwrap_or_else(|_| "*".to_string());
```

## Step 5: WebSocket (Fly.io)

If using WebSocket, ensure Fly.io proxies it. The default HTTP service supports WebSocket. Use `wss://` in production:

```typescript
const WS_URL = import.meta.env.PUBLIC_WS_URL || 'wss://your-api.fly.dev/ws';
```

## Expected Output

- API: `https://trading-room-api.fly.dev/health` returns ok
- Frontend: `https://your-app.vercel.app` loads and fetches from API
- WebSocket connects if configured

## Hands-On Checklist

1. [ ] Deploy API to Fly.io or Railway
2. [ ] Add Postgres; set DATABASE_URL
3. [ ] Deploy frontend to Vercel; set VITE_API_URL
4. [ ] Configure CORS for frontend origin
5. [ ] Test end-to-end

## Git Checkpoint

```bash
git add fly.toml .dockerignore
git commit -m "Add deployment configuration"
```
