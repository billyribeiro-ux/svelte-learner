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
