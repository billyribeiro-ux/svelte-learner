---
title: Integration Tests
module: 23
order: 3
concepts:
  - Axum TestClient
  - SQLx test database
  - Test GET /api/symbols, GET /health
---

## Overview

Use `axum::test` or `axum_test` to create an in-process test client. Test `/health`, `/api/symbols`, and other endpoints. Use a test database (separate Postgres or SQLite) or mock the pool.

## Step 1: Add Dev Dependency

```bash
cargo add --dev axum-test
```

Or use `axum::test` (built-in in axum 0.7+):

```rust
use axum::Router;
use axum::body::Body;
use axum::http::{Request, StatusCode};
use tower::ServiceExt;
```

## Step 2: Create tests/api_tests.rs

Create `trading-room-api/tests/api_tests.rs`:

```rust
// Integration test: requires DB. Use TEST_DATABASE_URL or skip if not set.
// For CI, use a containerized Postgres.

#[tokio::test]
#[ignore] // Run with: cargo test -- --ignored
async fn test_health() {
    let app = build_test_app().await;
    let response = app
        .oneshot(
            Request::builder()
                .uri("/health")
                .body(Body::empty())
                .unwrap(),
        )
        .await
        .unwrap();

    assert_eq!(response.status(), StatusCode::OK);
    let body = axum::body::to_bytes(response.into_body(), usize::MAX).await.unwrap();
    assert_eq!(body.as_ref(), b"ok");
}

async fn build_test_app() -> Router {
    // Use TEST_DATABASE_URL or in-memory SQLite
    let database_url = std::env::var("TEST_DATABASE_URL")
        .unwrap_or_else(|_| "sqlite::memory:".to_string());

    let pool = sqlx::sqlite::SqlitePoolOptions::new()
        .connect(&database_url)
        .await
        .expect("Failed to connect to test DB");

    // Run migrations if needed
    // sqlx::migrate!("./migrations").run(&pool).await.unwrap();

    crate::router(pool) // Your app router
}
```

**Note:** Adjust for your router structure. If you use `AppState` with PgPool, use a real test Postgres. Simpler: test `/health` only (no DB):

```rust
use trading_room_api::*; // your lib

#[tokio::test]
async fn test_health() {
    let app = app_with_pool(None).await; // pass None for no DB, or mock
    let response = app
        .oneshot(Request::get("/health").body(Body::empty()).unwrap())
        .await
        .unwrap();
    assert_eq!(response.status(), StatusCode::OK);
}
```

## Step 3: Simpler Health-Only Test (No DB)

If `/health` doesn't need DB:

```rust
// trading-room-api/tests/health_test.rs
use axum::{body::Body, http::Request, Router};
use tower::ServiceExt;

async fn app() -> Router {
    // Build minimal app with just /health
    Router::new().route("/health", axum::routing::get(|| async { "ok" }))
}

#[tokio::test]
async fn health_returns_ok() {
    let app = app().await;
    let response = app
        .oneshot(Request::builder().uri("/health").body(Body::empty()).unwrap())
        .await
        .unwrap();

    assert_eq!(response.status(), 200);
    let body = axum::body::to_bytes(response.into_body(), usize::MAX).await.unwrap();
    assert_eq!(&body[..], b"ok");
}
```

## Step 4: Test with Real App and DB

For full integration, use `docker run postgres` or a GitHub Actions service. Set `TEST_DATABASE_URL` and run migrations before tests.

## Expected Output

- `cargo test` passes (or `cargo test -- --ignored` for DB tests)
- Health test passes with no DB

## Hands-On Checklist

1. [ ] Create tests/health_test.rs
2. [ ] Test GET /health returns 200
3. [ ] (Optional) Add /api/symbols test with test DB

## Git Checkpoint

```bash
git add tests/
git commit -m "Add integration tests"
```

---

**Next up:** Docker Compose.
