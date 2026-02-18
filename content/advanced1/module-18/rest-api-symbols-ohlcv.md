---
title: REST API: Symbols and OHLCV
module: 18
order: 3
concepts:
  - Axum extractors (Path, Query, State)
  - Json response
  - sqlx::query_as with FromRow
---

## Key Concepts

- **Extractors** — `Path`, `Query`, `State` pull data from the request; Axum passes them to your handler
- **Json** — Serializes your response as JSON with correct Content-Type header
- **sqlx::query_as** — Executes SQL and maps each row to a struct (requires `FromRow`)

## Why Extractors

Axum extractors make handlers declarative: you declare what you need (path param, query params, database pool), and Axum provides it. Invalid extractions (e.g. missing required query param) return 400 automatically.

## Step 1: Add Serde for JSON

```bash
cd trading-room-api
cargo add serde --features derive
```

Serde lets us serialize structs to JSON. Axum's `Json` response type uses it.

## Step 2: Create the Models

Create a new file `trading-room-api/src/models.rs` with this **entire** contents:

```rust
use serde::Serialize;
use sqlx::FromRow;

#[derive(Debug, Serialize, FromRow)]
pub struct Symbol {
    pub id: i32,
    pub symbol: String,
    pub name: String,
}

#[derive(Debug, Serialize, FromRow)]
pub struct Ohlcv {
    pub id: i32,
    pub symbol_id: i32,
    pub ts: chrono::DateTime<chrono::Utc>,
    pub open: rust_decimal::Decimal,
    pub high: rust_decimal::Decimal,
    pub low: rust_decimal::Decimal,
    pub close: rust_decimal::Decimal,
    pub volume: i64,
}
```

### What Each Line Does

- `use serde::Serialize` — Trait for converting structs to JSON
- `use sqlx::FromRow` — Trait for mapping a database row to a struct
- `#[derive(Serialize, FromRow)]` — Auto-implements both traits
- `chrono::DateTime<Utc>` — Timestamp type; SQLx maps `TIMESTAMPTZ` to it
- `rust_decimal::Decimal` — Exact decimal for prices; SQLx maps `DECIMAL` to it

Add chrono and rust_decimal (SQLx uses them for TIMESTAMPTZ and DECIMAL). If you added sqlx with `chrono,rust_decimal` features in the previous lesson, you're set. Otherwise:

```bash
cargo add chrono --features serde
cargo add rust_decimal --features db-postgres
```

Then ensure `Cargo.toml` has `sqlx` with: `features = ["runtime-tokio", "postgres", "chrono", "rust_decimal"]`

## Step 3: Add the models Module

Open `trading-room-api/src/main.rs` and add at the top (after the `use` lines):

```rust
mod models;
use models::{Ohlcv, Symbol};
```

## Step 4: Create the Handlers

Create a new file `trading-room-api/src/handlers.rs` with this **entire** contents:

```rust
use axum::{
    extract::{Path, State},
    Json,
};
use sqlx::PgPool;

use crate::models::{Ohlcv, Symbol};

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
```

### What Each Line Does

- `State(pool): State<PgPool>` — Extracts the pool we passed to `.with_state(pool)`; Axum injects it
- `Path(symbol): Path<String>` — Extracts `:symbol` from the URL (e.g. `/api/ohlcv/AAPL` → `symbol = "AAPL"`)
- `Json(symbols)` — Serializes the vec to JSON and sets `Content-Type: application/json`
- `sqlx::query_as::<_, Symbol>(...)` — Executes the query and maps each row to a `Symbol`
- `.bind(&symbol)` — Binds the path param to `$1` (prevents SQL injection)
- `unwrap_or_default()` — Returns empty vec on error; in production you'd return proper errors

## Step 5: Update main.rs

Replace the entire contents of `trading-room-api/src/main.rs` with:

```rust
mod handlers;
mod models;
use axum::{routing::get, Router};
use sqlx::postgres::PgPoolOptions;

use handlers::{get_ohlcv, get_symbols};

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
        .with_state(pool);

    let listener = tokio::net::TcpListener::bind("127.0.0.1:3000").await.unwrap();
    println!("Listening on 127.0.0.1:3000");
    axum::serve(listener, app).await.unwrap();
}

async fn handler() -> &'static str {
    "Hello from Trading Room API"
}
```

### What Each New Line Does

- `mod handlers;` — Declares the handlers module
- `mod models;` — Declares the models module (we use Symbol, Ohlcv indirectly via handlers)
- `use handlers::{get_ohlcv, get_symbols}` — Import our handler functions
- `.route("/api/symbols", get(get_symbols))` — `GET /api/symbols` calls `get_symbols`
- `.route("/api/ohlcv/:symbol", get(get_ohlcv))` — `GET /api/ohlcv/AAPL` calls `get_ohlcv` with `symbol = "AAPL"`

## Step 6: Seed Some Data (Optional)

To test, insert sample data. Run this in `psql` or a SQL client:

```sql
INSERT INTO symbols (symbol, name) VALUES
  ('AAPL', 'Apple Inc.'),
  ('MSFT', 'Microsoft Corp.')
ON CONFLICT (symbol) DO NOTHING;
```

Or add a seed script; for now `GET /api/symbols` will return `[]` if empty.

## Expected Output

```bash
cargo run
```

- `GET http://127.0.0.1:3000/api/symbols` → `[]` or `[{"id":1,"symbol":"AAPL","name":"Apple Inc."},...]`
- `GET http://127.0.0.1:3000/api/ohlcv/AAPL` → `[]` or OHLCV rows

Use curl or your browser:

```bash
curl http://127.0.0.1:3000/api/symbols
```

## Git Checkpoint

```bash
git add .
git commit -m "Add REST API for symbols and OHLCV"
```
