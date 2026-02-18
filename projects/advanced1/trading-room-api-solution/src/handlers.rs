use axum::{
    extract::{FromRequestParts, Path, State},
    http::{request::Parts, StatusCode},
    Json,
};
use sqlx::PgPool;
use std::convert::Infallible;

use crate::models::{Ohlcv, Symbol, WatchlistItem, WatchlistSymbol};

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

pub async fn get_health(
    State(pool): State<sqlx::PgPool>,
) -> Result<Json<serde_json::Value>, (StatusCode, Json<serde_json::Value>)> {
    match sqlx::query("SELECT 1").fetch_one(&pool).await {
        Ok(_) => Ok(Json(serde_json::json!({ "status": "ok" }))),
        Err(_) => Err((
            StatusCode::SERVICE_UNAVAILABLE,
            Json(serde_json::json!({ "status": "error", "message": "database unavailable" })),
        )),
    }
}

#[derive(serde::Deserialize)]
pub struct AddWatchlistBody {
    pub symbol_id: i32,
}
