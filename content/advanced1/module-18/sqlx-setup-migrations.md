---
title: SQLx Setup and Migrations
module: 18
order: 2
concepts:
  - SQLx compile-time query verification
  - Migrations
  - Connection pool
---

## Key Concepts

- **SQLx** — Async SQL toolkit with compile-time query verification against a real database
- **Migrations** — Version-controlled SQL files; `sqlx migrate run` applies them in order
- **Connection pool** — Reuses database connections for concurrent requests instead of opening a new connection per request

## Why SQLx

SQLx verifies your SQL at compile time—typos and schema mismatches cause the build to fail before deployment. Migrations keep schema changes reproducible across dev, staging, and production.

## Step 1: Add SQLx Dependency

```bash
cd trading-room-api
cargo add sqlx --features runtime-tokio,postgres,chrono,rust_decimal
```

**What each flag does:**
- `runtime-tokio` — Use Tokio as the async runtime (matches Axum)
- `postgres` — Enable PostgreSQL support
- `chrono` — Enables `DateTime<Utc>` for TIMESTAMPTZ columns (needed for OHLCV)
- `rust_decimal` — Enables `Decimal` for DECIMAL columns (needed for prices)

## Step 2: Install sqlx-cli

The SQLx CLI lets you create and run migrations:

```bash
cargo install sqlx-cli --no-default-features --features postgres
```

Create a PostgreSQL database named `trading_room`:

```bash
# If you have psql installed:
createdb trading_room

# Or use Docker:
# docker run -d -p 5432:5432 -e POSTGRES_PASSWORD=postgres postgres
# Then: psql -h localhost -U postgres -c "CREATE DATABASE trading_room;"
```

## Step 3: Create .env File

Create `trading-room-api/.env` (never commit this file—it's in .gitignore):

```
DATABASE_URL=postgres://postgres:postgres@localhost:5432/trading_room
```

Replace `postgres:postgres` with your actual username and password if different.

## Step 4: Create the Migration

```bash
sqlx migrate add create_symbols
```

This creates `migrations/` and a new file like `migrations/20240118120000_create_symbols.sql`. Edit that file (the timestamp prefix may differ—use the file that was created):

## Step 5: Write the Migration SQL

Open `migrations/XXXXXX_create_symbols.sql` and replace its contents with:

```sql
-- Create symbols table: one row per ticker (AAPL, MSFT, etc.)
CREATE TABLE IF NOT EXISTS symbols (
    id SERIAL PRIMARY KEY,
    symbol VARCHAR(20) NOT NULL UNIQUE,
    name VARCHAR(100) NOT NULL
);

-- Create ohlcv table: one row per candle (open, high, low, close, volume)
CREATE TABLE IF NOT EXISTS ohlcv (
    id SERIAL PRIMARY KEY,
    symbol_id INT NOT NULL REFERENCES symbols(id),
    ts TIMESTAMPTZ NOT NULL,
    open DECIMAL(18, 4) NOT NULL,
    high DECIMAL(18, 4) NOT NULL,
    low DECIMAL(18, 4) NOT NULL,
    close DECIMAL(18, 4) NOT NULL,
    volume BIGINT NOT NULL
);

-- Index for fast lookups by symbol and time range
CREATE INDEX idx_ohlcv_symbol_ts ON ohlcv(symbol_id, ts);
```

### What Each Part Does

- `CREATE TABLE IF NOT EXISTS` — Creates the table; safe to run multiple times (won't error if table exists)
- `symbols(id)` — Primary key; `ohlcv.symbol_id` references it
- `TIMESTAMPTZ` — Timestamp with timezone; important for global trading data
- `DECIMAL(18, 4)` — Fixed precision for prices (no floating-point rounding errors)
- `idx_ohlcv_symbol_ts` — Speeds up queries like "get OHLCV for AAPL between date X and Y"

## Step 6: Run the Migration

```bash
sqlx migrate run
```

You should see:

```
Applied 20240118120000_create_symbols (43.2ms)
```

## Step 7: Add dotenvy and Update main.rs

We need to load `.env` at runtime. Add dotenvy:

```bash
cargo add dotenvy
```

Replace the entire contents of `trading-room-api/src/main.rs` with:

```rust
use axum::{routing::get, Router};
use sqlx::postgres::PgPoolOptions;

#[tokio::main]
async fn main() {
    // Load .env so DATABASE_URL is available
    dotenvy::dotenv().ok();

    let database_url = std::env::var("DATABASE_URL")
        .expect("DATABASE_URL must be set in .env");

    // Create a connection pool (reuses connections across requests)
    let pool = PgPoolOptions::new()
        .max_connections(5)
        .connect(&database_url)
        .await
        .expect("Failed to connect to database");

    let app = Router::new()
        .route("/", get(handler))
        .with_state(pool);

    let listener = tokio::net::TcpListener::bind("127.0.0.1:3000").await.unwrap();
    println!("Listening on 127.0.0.1:3000");
    axum::serve(listener, app).await.unwrap();
}

async fn handler() -> &'static str {
    "Hello from Trading Room API"
}
```

### What Each Line Does

- `dotenvy::dotenv().ok()` — Loads `.env` into `std::env`; `.ok()` ignores "file not found" (optional in prod)
- `std::env::var("DATABASE_URL")` — Reads the connection string
- `PgPoolOptions::new()` — Configures the pool
- `.max_connections(5)` — Max 5 concurrent connections (tune for your load)
- `.connect(&database_url)` — Connects and creates the pool
- `.with_state(pool)` — Makes the pool available to handlers via `State<PgPool>` extractor
- Handlers can now use `State(pool): State<PgPool>` to run queries

## Step 8: Update .env.example

Update `trading-room-api/.env.example`:

```
DATABASE_URL=postgres://user:password@localhost:5432/trading_room
PORT=3000
```

## Expected Output

```bash
cargo run
```

You should see:

```
   Compiling trading-room-api v0.1.0
    Finished dev [unoptimized + debuginfo] target(s)
     Running `target/debug/trading-room-api`
Listening on 127.0.0.1:3000
```

Visit `http://127.0.0.1:3000` — you should see `Hello from Trading Room API`. The server now has a working database pool ready for the next lesson.

## Git Checkpoint

```bash
git add .
git commit -m "Add SQLx migrations for symbols and OHLCV"
```
