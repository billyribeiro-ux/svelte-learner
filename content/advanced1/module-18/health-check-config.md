---
title: Health Check and Config
module: 18
order: 6
concepts:
  - Health endpoint
  - Database ping
  - Config from env
---

## Key Concepts

- **Health check** — `/health` returns 200 if the server and DB are okay; used by load balancers, Kubernetes, and monitoring
- **Config** — Read `PORT`, `DATABASE_URL`, `CORS_ORIGIN` from env at startup; validate required vars early

## Step 1: Create the Config Module

Create a new file `trading-room-api/src/config.rs` with this **entire** contents:

```rust
pub struct Config {
    pub port: u16,
    pub database_url: String,
}

impl Config {
    pub fn from_env() -> Result<Self, String> {
        let port = std::env::var("PORT")
            .ok()
            .and_then(|s| s.parse().ok())
            .unwrap_or(3000);

        let database_url = std::env::var("DATABASE_URL")
            .map_err(|_| "DATABASE_URL must be set in .env")?;

        Ok(Config {
            port,
            database_url,
        })
    }
}
```

### What Each Part Does

- `from_env()` — Loads config from environment variables; returns `Err` if required vars are missing
- `port` — Defaults to 3000 if `PORT` is unset or invalid
- `database_url` — Required; no default (you must set it in `.env`)

## Step 2: Add serde_json

```bash
cargo add serde_json
```

## Step 3: Add the Health Handler

Open `trading-room-api/src/handlers.rs` and add this function (after `remove_from_watchlist` and before `AddWatchlistBody`):

```rust
pub async fn get_health(
    State(pool): State<sqlx::PgPool>,
) -> Result<axum::Json<serde_json::Value>, (axum::http::StatusCode, axum::Json<serde_json::Value>)> {
    match sqlx::query("SELECT 1").fetch_one(&pool).await {
        Ok(_) => Ok(axum::Json(serde_json::json!({ "status": "ok" }))),
        Err(_) => Err((
            axum::http::StatusCode::SERVICE_UNAVAILABLE,
            axum::Json(serde_json::json!({ "status": "error", "message": "database unavailable" })),
        )),
    }
}
```

### What Each Line Does

- `State(pool)` — Extracts the DB pool to run `SELECT 1`
- `Result<..., (...)>` — `Ok` returns 200; `Err` returns 503 with JSON body
- `sqlx::query("SELECT 1")` — Minimal query to verify DB connectivity
- `SERVICE_UNAVAILABLE` — HTTP 503; standard for "service down"

## Step 4: Add the health Route and Config to main.rs

Update `main.rs` to use `Config` and add the health route. Replace the entire contents with:

```rust
mod config;
mod error;
mod handlers;
mod models;
use axum::{routing::{get, delete}, Router};
use sqlx::postgres::PgPoolOptions;
use tower_http::cors::{Any, CorsLayer};
use tower_http::trace::TraceLayer;

use handlers::{add_to_watchlist, get_health, get_ohlcv, get_symbols, get_watchlist, remove_from_watchlist};

#[tokio::main]
async fn main() {
    dotenvy::dotenv().ok();

    let config = config::Config::from_env().expect("Invalid config: check .env");
    let pool = PgPoolOptions::new()
        .max_connections(5)
        .connect(&config.database_url)
        .await
        .expect("Failed to connect to database");

    let cors = CorsLayer::new()
        .allow_origin(Any)
        .allow_methods(Any)
        .allow_headers(Any);

    let app = Router::new()
        .route("/", get(handler))
        .route("/health", get(get_health))
        .route("/api/symbols", get(get_symbols))
        .route("/api/ohlcv/:symbol", get(get_ohlcv))
        .route("/api/watchlist", get(get_watchlist).post(add_to_watchlist))
        .route("/api/watchlist/:symbol_id", delete(remove_from_watchlist))
        .layer(TraceLayer::new_for_http())
        .layer(cors)
        .with_state(pool);

    let addr = std::net::SocketAddr::from(([127, 0, 0, 1], config.port));
    let listener = tokio::net::TcpListener::bind(addr).await.unwrap();
    println!("Listening on http://127.0.0.1:{}", config.port);
    axum::serve(listener, app).await.unwrap();
}

async fn handler() -> &'static str {
    "Hello from Trading Room API"
}
```

### What Each Change Does

- `config::Config::from_env()` — Loads and validates config before starting
- `config.database_url` — Uses the validated URL
- `route("/health", get(get_health))` — Health check endpoint
- `SocketAddr::from(([127, 0, 0, 1], config.port))` — Binds to port from env (default 3000)

## Step 5: Update .env.example

Update `trading-room-api/.env.example`:

```
DATABASE_URL=postgres://user:password@localhost:5432/trading_room
PORT=3000
```

## Expected Output

```bash
cargo run
```

- `GET http://127.0.0.1:3000/health` → `200` and `{"status":"ok"}` when DB is up
- If you stop Postgres and hit `/health`, you get `503` and `{"status":"error","message":"database unavailable"}`
- Server binds to `PORT` from env (default 3000)

## Git Checkpoint

```bash
git add .
git commit -m "Add health check and config"
```
