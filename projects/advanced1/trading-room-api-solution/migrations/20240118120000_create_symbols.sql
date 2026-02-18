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
