const n=`---
title: SQLx Setup and Migrations
module: 18
order: 2
concepts:
  - SQLx compile-time query verification
  - Migrations
  - Connection pool
---

## Key Concepts

- **SQLx** — Async SQL toolkit; compile-time query verification against a real DB
- **Migrations** — Version-controlled SQL files; \`sqlx migrate run\` applies them
- **Connection pool** — Reuse DB connections for concurrent requests

## Why SQLx

SQLx verifies queries at compile time—typos and schema mismatches fail the build. Migrations keep schema changes reproducible across dev and prod.

## Step 1: Add SQLx and Create Database

\`\`\`bash
cargo add sqlx --features runtime-tokio,postgres
cargo install sqlx-cli --no-default-features --features postgres
\`\`\`

Create a PostgreSQL database named \`trading_room\` (e.g. \`createdb trading_room\` or via pgAdmin).

## Step 2: Environment and Migrations

\`\`\`bash
echo 'DATABASE_URL=postgres://user:password@localhost:5432/trading_room' > .env
sqlx migrate add create_symbols
\`\`\`

Edit \`migrations/001_create_symbols.sql\`:

\`\`\`sql
CREATE TABLE IF NOT EXISTS symbols (
    id SERIAL PRIMARY KEY,
    symbol VARCHAR(20) NOT NULL UNIQUE,
    name VARCHAR(100) NOT NULL
);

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

CREATE INDEX idx_ohlcv_symbol_ts ON ohlcv(symbol_id, ts);
\`\`\`

## Step 3: Run Migrations and Wire Up Pool

\`\`\`bash
sqlx migrate run
\`\`\`

Update \`src/main.rs\` to create a pool and run migrations on startup. See curriculum for full code.

## Expected Output

- \`sqlx migrate run\` prints \`Applied 001_create_symbols\`
- Server starts with a pooled DB connection

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add SQLx migrations for symbols and OHLCV"
\`\`\`
`;export{n as default};
