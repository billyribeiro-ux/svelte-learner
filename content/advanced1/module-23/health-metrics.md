---
title: Health and Metrics
module: 23
order: 2
concepts:
  - /metrics endpoint
  - Simple JSON or Prometheus format
---

## Overview

Expose a `/metrics` endpoint for monitoring. Return JSON (uptime, request count) or Prometheus text format for scraping by Prometheus/Grafana.

## Step 1: Add Metrics State

In `trading-room-api/src/main.rs`, add global counters (or use a shared state):

```rust
use std::sync::atomic::{AtomicU64, Ordering};

static REQUEST_COUNT: AtomicU64 = AtomicU64::new(0);
static START_TIME: std::sync::OnceLock<std::time::Instant> = std::sync::OnceLock::new();

fn start_time() -> std::time::Instant {
    *START_TIME.get_or_init(std::time::Instant::now)
}
```

## Step 2: Create /metrics Handler

```rust
use axum::Json;
use std::collections::HashMap;

pub async fn get_metrics() -> String {
    let uptime_secs = start_time().elapsed().as_secs();
    let requests = REQUEST_COUNT.load(Ordering::Relaxed);

    // Prometheus text format
    format!(
        "# HELP trading_requests_total Total HTTP requests\n\
         # TYPE trading_requests_total counter\ntrading_requests_total {}\n\
         # HELP trading_uptime_seconds Uptime in seconds\n\
         # TYPE trading_uptime_seconds gauge\ntrading_uptime_seconds {}\n",
        requests, uptime_secs
    )
}
```

For JSON instead:

```rust
pub async fn get_metrics_json() -> Json<HashMap<&'static str, u64>> {
    let mut m = HashMap::new();
    m.insert("uptime_secs", start_time().elapsed().as_secs());
    m.insert("request_count", REQUEST_COUNT.load(Ordering::Relaxed));
    Json(m)
}
```

## Step 3: Increment Counter in Middleware

Add a layer that increments `REQUEST_COUNT` for each request. Simple approach: wrap the router or use `tower_http::trace`. Or add to a custom middleware:

```rust
use axum::middleware;

async fn metrics_middleware(
    request: axum::extract::Request,
    next: axum::middleware::Next,
) -> axum::response::Response {
    REQUEST_COUNT.fetch_add(1, Ordering::Relaxed);
    next.run(request).await
}
```

Then:

```rust
.layer(middleware::from_fn(metrics_middleware))
```

## Step 4: Register Route

```rust
.route("/metrics", get(get_metrics))
```

## Expected Output

- `GET /metrics` returns Prometheus-format text (or JSON)
- `curl http://localhost:3000/metrics`

## Hands-On Checklist

1. [ ] Add metrics handler
2. [ ] Add middleware to increment request count
3. [ ] Register /metrics route

## Git Checkpoint

```bash
git add src/main.rs src/handlers.rs
git commit -m "Add health and metrics endpoint"
```

---

**Next up:** Integration tests.
