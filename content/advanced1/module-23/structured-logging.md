---
title: Structured Logging (tracing)
module: 23
order: 1
concepts:
  - tracing and tracing-subscriber
  - #[tracing::instrument]
  - Structured logs (JSON or pretty)
---

## Overview

Use Rust's `tracing` crate for structured logging. Add `#[tracing::instrument]` to handlers for automatic request logging. Use `tracing-subscriber` to format output (pretty for dev, JSON for production).

## Step 1: Add Dependencies

```bash
cargo add tracing tracing-subscriber
```

## Step 2: Initialize Subscriber in main

In `trading-room-api/src/main.rs`, at the top of `main`:

```rust
use tracing_subscriber::{layer::SubscriberExt, util::SubscriberInitExt};

#[tokio::main]
async fn main() {
    tracing_subscriber::registry()
        .with(tracing_subscriber::fmt::layer().with_target(true))
        .with(tracing_subscriber::EnvFilter::from_default_env().add_directive("info".parse().unwrap()))
        .init();

    tracing::info!("Starting trading-room-api");
    // ... rest of main
}
```

For JSON in production:

```rust
let fmt_layer = tracing_subscriber::fmt::layer()
    .with_target(true)
    .json();
tracing_subscriber::registry()
    .with(tracing_subscriber::EnvFilter::from_default_env())
    .with(fmt_layer)
    .init();
```

## Step 3: Add #[instrument] to Handlers

In `handlers.rs`:

```rust
use tracing;

#[tracing::instrument(skip(state))]
pub async fn get_symbols(State(state): State<AppState>) -> Json<Vec<Symbol>> {
    tracing::debug!("Fetching symbols");
    let symbols = sqlx::query_as::<_, Symbol>("SELECT id, symbol, name FROM symbols")
        .fetch_all(&state.pool)
        .await
        .unwrap_or_default();
    Json(symbols)
}

#[tracing::instrument(skip(state))]
pub async fn get_health() -> &'static str {
    "ok"
}
```

### What Each Part Does

- `#[tracing::instrument]` — Logs function entry with args, exit with result (or error)
- `skip(state)` — Don't log the state (may be large)
- `EnvFilter::from_default_env()` — Use `RUST_LOG` env var (e.g. `RUST_LOG=debug`)

## Expected Output

- Logs show request context and handler execution
- `RUST_LOG=debug cargo run` for verbose logs

## Hands-On Checklist

1. [ ] Add tracing and tracing-subscriber
2. [ ] Init subscriber in main
3. [ ] Add #[instrument] to handlers

## Git Checkpoint

```bash
git add src/main.rs src/handlers.rs Cargo.toml
git commit -m "Add structured logging with tracing"
```

---

**Next up:** Health and metrics.
