---
title: Docker Compose
module: 23
order: 4
concepts:
  - Dockerfile for Rust
  - docker-compose: postgres, api, frontend
---

## Overview

Create a Dockerfile for the Rust API (multi-stage: build then minimal runtime) and a docker-compose.yml that orchestrates Postgres, the API, and optionally the SvelteKit frontend.

## Step 1: Create Dockerfile for API

Create `trading-room-api/Dockerfile`:

```dockerfile
# Build stage
FROM rust:1.83-bookworm AS builder
WORKDIR /app

COPY Cargo.toml Cargo.lock ./
COPY src ./src

RUN cargo build --release

# Runtime stage
FROM debian:bookworm-slim
RUN apt-get update && apt-get install -y ca-certificates && rm -rf /var/lib/apt/lists/*
COPY --from=builder /app/target/release/trading-room-api /usr/local/bin/
EXPOSE 3000
ENTRYPOINT ["/usr/local/bin/trading-room-api"]
```

**Note:** For SQLx compile-time checking, the build may need DB at compile time. Use `sqlx prepare` or `SQLX_OFFLINE=true`:

```dockerfile
ENV SQLX_OFFLINE=true
RUN cargo build --release
```

## Step 2: Create docker-compose.yml

Create `trading-room-api/docker-compose.yml` (or at repo root):

```yaml
services:
  postgres:
    image: postgres:16-alpine
    environment:
      POSTGRES_USER: trading
      POSTGRES_PASSWORD: trading_secret
      POSTGRES_DB: trading_room
    ports:
      - "5432:5432"
    volumes:
      - pgdata:/var/lib/postgresql/data

  api:
    build: .
    ports:
      - "3000:3000"
    environment:
      DATABASE_URL: postgres://trading:trading_secret@postgres:5432/trading_room
      PORT: 3000
    depends_on:
      - postgres

volumes:
  pgdata:
```

## Step 3: Run Migrations on Startup

Ensure the API runs migrations. In Rust:

```rust
sqlx::migrate!().run(&pool).await?;
```

Or add a separate migration step in compose:

```yaml
migrate:
  image: postgres:16-alpine
  depends_on:
    - postgres
  environment:
    PGPASSWORD: trading_secret
  command: psql -h postgres -U trading -d trading_room -f /migrations/...
```

Simpler: run migrations in the API's main before starting the server.

## Step 4: Run

```bash
cd trading-room-api
docker compose up --build
```

API at `http://localhost:3000`, Postgres on 5432.

## Expected Output

- `docker compose up` starts Postgres and API
- API connects to DB; health and symbols endpoints work

## Hands-On Checklist

1. [ ] Create Dockerfile (multi-stage)
2. [ ] Create docker-compose.yml
3. [ ] Test `docker compose up`
4. [ ] Run migrations (in API or separate service)

## Git Checkpoint

```bash
git add Dockerfile docker-compose.yml
git commit -m "Add Docker Compose"
```

---

**Next up:** Deployment.
