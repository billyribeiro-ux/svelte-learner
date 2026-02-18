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
