---
title: CORS and Error Handling
module: 18
order: 5
concepts:
  - Tower CORS layer
  - Custom ApiError type
  - IntoResponse for errors
---

## Key Concepts

- **CORS** — Cross-Origin Resource Sharing; the browser blocks requests from other origins unless the server sends permissive headers
- **ApiError** — Custom error enum; implement `IntoResponse` so Axum returns proper JSON and status codes
- **Tower** — Middleware stack; `tower-http` provides `CorsLayer` and `TraceLayer`

## Why CORS

SvelteKit runs on a different origin (e.g. `http://localhost:5173`) than the Rust API (`http://localhost:3000`). Without CORS headers, the browser blocks `fetch` requests. The server must send `Access-Control-Allow-Origin` (and related headers) to allow cross-origin requests.

## Step 1: Add tower-http and CORS

```bash
cd trading-room-api
cargo add tower-http --features cors,trace
```

## Step 2: Create the Error Type

Create a new file `trading-room-api/src/error.rs` with this **entire** contents:

```rust
use axum::{
    http::StatusCode,
    response::{IntoResponse, Response},
    Json,
};
use serde::Serialize;

#[derive(Debug)]
pub enum ApiError {
    NotFound(String),
    BadRequest(String),
    Internal(String),
}

impl From<sqlx::Error> for ApiError {
    fn from(err: sqlx::Error) -> Self {
        use sqlx::Error;
        match &err {
            Error::RowNotFound => ApiError::NotFound("Resource not found".to_string()),
            Error::Database(db) if db.is_unique_violation() => {
                ApiError::BadRequest("Duplicate entry".to_string())
            }
            Error::Database(db) if db.is_foreign_key_violation() => {
                ApiError::BadRequest("Invalid reference".to_string())
            }
            _ => ApiError::Internal(err.to_string()),
        }
    }
}

#[derive(Serialize)]
struct ErrorBody {
    error: String,
}

impl IntoResponse for ApiError {
    fn into_response(self) -> Response {
        let (status, message) = match &self {
            ApiError::NotFound(msg) => (StatusCode::NOT_FOUND, msg.clone()),
            ApiError::BadRequest(msg) => (StatusCode::BAD_REQUEST, msg.clone()),
            ApiError::Internal(msg) => (StatusCode::INTERNAL_SERVER_ERROR, msg.clone()),
        };
        (status, Json(ErrorBody { error: message })).into_response()
    }
}
```

### What Each Part Does

- `ApiError` — Enum for API errors; each variant maps to an HTTP status
- `From<sqlx::Error>` — Converts DB errors to `ApiError`; `?` operator uses this
- `IntoResponse` — Axum calls this to turn an error into an HTTP response
- `ErrorBody` — JSON shape `{"error": "message"}` for client parsing
- `(status, Json(...)).into_response()` — Combines status code and JSON body

## Step 3: Add the error Module

Open `trading-room-api/src/main.rs` and add at the top:

```rust
mod error;
```

## Step 4: Add CORS Layer to main.rs

We'll update `main.rs` to add `CorsLayer` and `TraceLayer`. The CORS layer must allow your SvelteKit origin. Replace the entire contents of `trading-room-api/src/main.rs` with:

```rust
mod error;
mod handlers;
mod models;
use axum::{routing::{get, delete}, Router};
use sqlx::postgres::PgPoolOptions;
use tower_http::{cors::{Any, CorsLayer}, trace::TraceLayer};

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

    let cors = CorsLayer::new()
        .allow_origin(Any)
        .allow_methods(Any)
        .allow_headers(Any);

    let app = Router::new()
        .route("/", get(handler))
        .route("/api/symbols", get(get_symbols))
        .route("/api/ohlcv/:symbol", get(get_ohlcv))
        .route("/api/watchlist", get(get_watchlist).post(add_to_watchlist))
        .route("/api/watchlist/:symbol_id", delete(remove_from_watchlist))
        .layer(TraceLayer::new_for_http())
        .layer(cors)
        .with_state(pool);

    let listener = tokio::net::TcpListener::bind("127.0.0.1:3000").await.unwrap();
    println!("Listening on 127.0.0.1:3000");
    axum::serve(listener, app).await.unwrap();
}

async fn handler() -> &'static str {
    "Hello from Trading Room API"
}
```

### What Each New Part Does

- `CorsLayer::new()` — Builds CORS middleware
- `.allow_origin(Any)` — Allows any origin (fine for dev; restrict in production, e.g. `http://localhost:5173`)
- `.allow_methods(Any)` — Allows GET, POST, DELETE, etc.
- `.allow_headers(Any)` — Allows `Content-Type`, `X-User-Id`, etc.
- `.layer(TraceLayer::new_for_http())` — Logs request/response for debugging
- `.layer(cors)` — Applies CORS to all routes below it

For production, use a specific origin:

```rust
use tower_http::cors::CorsLayer;
// ...
.allow_origin("http://localhost:5173".parse::<axum::http::HeaderValue>().unwrap())
```

## Step 5: Use ApiError in Handlers (Optional)

To return proper errors instead of `unwrap_or_default`, change a handler. For example, in `handlers.rs` you could make `get_ohlcv` return `Result<Json<Vec<Ohlcv>>, ApiError>`:

```rust
use crate::error::ApiError;
// ...
pub async fn get_ohlcv(
    State(pool): State<PgPool>,
    Path(symbol): Path<String>,
) -> Result<Json<Vec<Ohlcv>>, ApiError> {
    let rows = sqlx::query_as::<_, Ohlcv>(/* ... */)
        .bind(&symbol)
        .fetch_all(&pool)
        .await?;
    Ok(Json(rows))
}
```

The `?` operator converts `sqlx::Error` to `ApiError` via our `From` impl, and Axum converts `ApiError` to a response via `IntoResponse`. For this lesson, the existing `unwrap_or_default` behavior is fine; you can adopt `ApiError` in later lessons.

## Expected Output

```bash
cargo run
```

- SvelteKit can fetch from the API without CORS errors
- Invalid requests (e.g. malformed JSON) can return 400 with `{"error":"..."}` once you wire `ApiError` into handlers

## Git Checkpoint

```bash
git add .
git commit -m "Add CORS and error handling"
```
