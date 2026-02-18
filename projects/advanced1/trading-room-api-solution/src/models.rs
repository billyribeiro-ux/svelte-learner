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

#[derive(Debug, Serialize, FromRow)]
pub struct WatchlistItem {
    pub id: i32,
    pub user_id: String,
    pub symbol_id: i32,
    pub sort_order: i32,
    pub created_at: chrono::DateTime<chrono::Utc>,
}

#[derive(Debug, Serialize, FromRow)]
pub struct WatchlistSymbol {
    pub id: i32,
    pub symbol_id: i32,
    pub symbol: String,
    pub name: String,
    pub sort_order: i32,
}
