---
title: REST API: Watchlist
module: 18
order: 4
concepts:
  - CRUD handlers
  - User context (header or mock)
  - SQLx migrations for new tables
---

## Key Concepts

- **CRUD** — Create, Read, Update, Delete for watchlist items
- **user_id** — For now, from `X-User-Id` header or mock; auth comes later

## Step 1: Create the Migration

```bash
cd trading-room-api
sqlx migrate add create_watchlist
```

This creates `migrations/XXXXXX_create_watchlist.sql`. Open that file and replace its contents with:

```sql
-- Watchlist: user's saved symbols in custom order
CREATE TABLE IF NOT EXISTS watchlist (
    id SERIAL PRIMARY KEY,
    user_id VARCHAR(100) NOT NULL,
    symbol_id INT NOT NULL REFERENCES symbols(id),
    sort_order INT NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(user_id, symbol_id)
);

CREATE INDEX idx_watchlist_user ON watchlist(user_id);
```

### What Each Part Does

- `user_id VARCHAR(100)` — User identifier; from header for now; later from JWT/session
- `symbol_id` — References `symbols(id)`; one row per user+symbol pair
- `sort_order` — Order items in the list (0 = first)
- `UNIQUE(user_id, symbol_id)` — Prevents adding the same symbol twice per user
- `idx_watchlist_user` — Fast lookups by user

Run the migration:

```bash
sqlx migrate run
```

## Step 2: Add the Watchlist Model

Open `trading-room-api/src/models.rs` and add at the end:

```rust
#[derive(Debug, Serialize, FromRow)]
pub struct WatchlistItem {
    pub id: i32,
    pub user_id: String,
    pub symbol_id: i32,
    pub sort_order: i32,
    pub created_at: chrono::DateTime<chrono::Utc>,
}

/// Response for GET /api/watchlist: symbols with watchlist metadata
#[derive(Debug, Serialize, FromRow)]
pub struct WatchlistSymbol {
    pub id: i32,
    pub symbol_id: i32,
    pub symbol: String,
    pub name: String,
    pub sort_order: i32,
}
```

## Step 3: Create the Watchlist Handlers

We need to read `X-User-Id` from request headers. Axum's `Request` extractor gives us access to the request; we'll read headers from it.

Replace the **entire** contents of `trading-room-api/src/handlers.rs` with:

```rust
use axum::{
    extract::{FromRequestParts, Path, State},
    http::{request::Parts, StatusCode},
    Json,
};
use sqlx::PgPool;
use std::convert::Infallible;

use crate::models::{Ohlcv, Symbol, WatchlistItem, WatchlistSymbol};

/// Extracts user ID from X-User-Id header; defaults to "default-user" for testing
pub(crate) struct UserId(pub String);

impl<S> FromRequestParts<S> for UserId
where
    S: Send + Sync,
{
    type Rejection = Infallible;

    async fn from_request_parts(parts: &mut Parts, _state: &S) -> Result<Self, Self::Rejection> {
        let user_id = parts
            .headers
            .get("x-user-id")
            .and_then(|v| v.to_str().ok())
            .map(|s| s.to_string())
            .unwrap_or_else(|| "default-user".to_string());
        Ok(UserId(user_id))
    }
}

pub async fn get_symbols(State(pool): State<PgPool>) -> Json<Vec<Symbol>> {
    let symbols = sqlx::query_as::<_, Symbol>("SELECT id, symbol, name FROM symbols ORDER BY symbol")
        .fetch_all(&pool)
        .await
        .unwrap_or_default();
    Json(symbols)
}

pub async fn get_ohlcv(
    State(pool): State<PgPool>,
    Path(symbol): Path<String>,
) -> Json<Vec<Ohlcv>> {
    let rows = sqlx::query_as::<_, Ohlcv>(
        "SELECT o.id, o.symbol_id, o.ts, o.open, o.high, o.low, o.close, o.volume
         FROM ohlcv o
         JOIN symbols s ON s.id = o.symbol_id
         WHERE s.symbol = $1
         ORDER BY o.ts DESC
         LIMIT 100",
    )
    .bind(&symbol)
    .fetch_all(&pool)
    .await
    .unwrap_or_default();
    Json(rows)
}

pub async fn get_watchlist(
    State(pool): State<PgPool>,
    UserId(user_id): UserId,
) -> Json<Vec<WatchlistSymbol>> {
    let rows = sqlx::query_as::<_, WatchlistSymbol>(
        "SELECT w.id, w.symbol_id, s.symbol, s.name, w.sort_order
         FROM watchlist w
         JOIN symbols s ON s.id = w.symbol_id
         WHERE w.user_id = $1
         ORDER BY w.sort_order, w.created_at",
    )
    .bind(&user_id)
    .fetch_all(&pool)
    .await
    .unwrap_or_default();
    Json(rows)
}

pub async fn add_to_watchlist(
    State(pool): State<PgPool>,
    UserId(user_id): UserId,
    Json(body): Json<AddWatchlistBody>,
) -> (StatusCode, Json<WatchlistItem>) {
    let row = sqlx::query_as::<_, WatchlistItem>(
        "INSERT INTO watchlist (user_id, symbol_id, sort_order)
         VALUES ($1, $2, COALESCE((SELECT MAX(sort_order) + 1 FROM watchlist WHERE user_id = $1), 0))
         ON CONFLICT (user_id, symbol_id) DO UPDATE SET sort_order = watchlist.sort_order
         RETURNING id, user_id, symbol_id, sort_order, created_at",
    )
    .bind(&user_id)
    .bind(body.symbol_id)
    .fetch_one(&pool)
    .await;

    match row {
        Ok(item) => (StatusCode::CREATED, Json(item)),
        Err(_) => {
            let fallback = WatchlistItem {
                id: 0,
                user_id: user_id.clone(),
                symbol_id: body.symbol_id,
                sort_order: 0,
                created_at: chrono::Utc::now(),
            };
            (StatusCode::INTERNAL_SERVER_ERROR, Json(fallback))
        }
    }
}

pub async fn remove_from_watchlist(
    State(pool): State<PgPool>,
    UserId(user_id): UserId,
    Path(symbol_id): Path<i32>,
) -> StatusCode {
    let result = sqlx::query(
        "DELETE FROM watchlist WHERE user_id = $1 AND symbol_id = $2",
    )
    .bind(&user_id)
    .bind(symbol_id)
    .execute(&pool)
    .await;

    match result {
        Ok(r) if r.rows_affected() > 0 => StatusCode::NO_CONTENT,
        _ => StatusCode::NOT_FOUND,
    }
}

#[derive(serde::Deserialize)]
pub struct AddWatchlistBody {
    pub symbol_id: i32,
}
```

## Step 5: Update main.rs

Add the new routes and handlers. Update the `Router` in `main.rs`:

```rust
.route("/api/watchlist", get(get_watchlist).post(add_to_watchlist))
.route("/api/watchlist/:symbol_id", axum::routing::delete(remove_from_watchlist))
```

And add the imports:

```rust
use axum::routing::delete;
use handlers::{add_to_watchlist, get_ohlcv, get_symbols, get_watchlist, remove_from_watchlist};
```

Your full `main.rs` should look like:

```rust
mod handlers;
mod models;
use axum::{routing::{get, delete}, Router};
use sqlx::postgres::PgPoolOptions;

use handlers::{add_to_watchlist, get_ohlcv, get_symbols, get_watchlist, remove_from_watchlist};

#[tokio::main]
async fn main() {
    dotenvy::dotenv().ok();

    let database_url = std::env::var("DATABASE_URL")
        .expect("DATABASE_URL must be set in .env");

    let pool = PgPoolOptions::new()
        .max_connections(5)
        .connect(&database_url)
        .await
        .expect("Failed to connect to database");

    let app = Router::new()
        .route("/", get(handler))
        .route("/api/symbols", get(get_symbols))
        .route("/api/ohlcv/:symbol", get(get_ohlcv))
        .route("/api/watchlist", get(get_watchlist).post(add_to_watchlist))
        .route("/api/watchlist/:symbol_id", delete(remove_from_watchlist))
        .with_state(pool);

    let listener = tokio::net::TcpListener::bind("127.0.0.1:3000").await.unwrap();
    println!("Listening on 127.0.0.1:3000");
    axum::serve(listener, app).await.unwrap();
}

async fn handler() -> &'static str {
    "Hello from Trading Room API"
}
```

## Expected Output

```bash
cargo run
```

- `GET /api/watchlist` — returns `[]` or user's symbols (add `X-User-Id: alice` header to test)
- `POST /api/watchlist` with `{"symbol_id": 1}` — adds symbol; returns 201
- `DELETE /api/watchlist/1` — removes symbol; returns 204

### What Each Part Does

- `UserId` extractor — Reads `X-User-Id` header or returns `"default-user"`; uses `FromRequestParts` so it works alongside `Json` body
- `get_watchlist` — Returns user's watchlist symbols joined with `symbols` table
- `add_to_watchlist` — Inserts or upserts; `ON CONFLICT` prevents duplicates
- `remove_from_watchlist` — Deletes by `user_id` and `symbol_id`; returns 204 or 404
</think>
Checking how Axum extracts headers:
<｜tool▁calls▁begin｜><｜tool▁call▁begin｜>
WebSearch