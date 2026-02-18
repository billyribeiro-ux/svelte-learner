const n=`---
title: Rust Project Setup
module: 18
order: 1
concepts:
  - Cargo and Rust project structure
  - Axum web framework
  - Tokio async runtime
  - Minimal HTTP server
---

## Key Concepts

- **Cargo** — Rust's package manager and build system; \`Cargo.toml\` declares dependencies
- **Axum** — Lightweight web framework built on Tokio; router, extractors, middleware
- **Tokio** — Async runtime; Axum runs on it for non-blocking I/O

## Why Rust for the Backend

We use Rust (Axum + Tokio + SQLx) instead of Node/SvelteKit server for production-grade APIs: type safety, memory safety, and excellent async performance. SvelteKit stays as the frontend; it fetches from our Rust API over HTTP.

## Step 1: Create the Rust Project

Create a new directory for the backend and initialize a Cargo project:

\`\`\`bash
mkdir -p trading-room-api
cd trading-room-api
cargo init
\`\`\`

**What this does:** \`cargo init\` creates \`Cargo.toml\` (manifest) and \`src/main.rs\` (entry point). The project name becomes \`trading-room-api\` from the directory name.

## Step 2: Add Dependencies

\`\`\`bash
cargo add axum tokio --features tokio/full
\`\`\`

**What each flag does:**
- \`axum\` — Web framework; we'll use \`Router\`, \`Json\`, \`extract::Path\`
- \`tokio\` — Async runtime; \`#[tokio::main]\` marks \`main\` as async
- \`--features tokio/full\` — Enables all Tokio features (macros, sync, fs, etc.) so Axum works

## Step 3: Write the Minimal Server

Replace the contents of \`trading-room-api/src/main.rs\`:

\`\`\`rust
use axum::{routing::get, Router};

#[tokio::main]
async fn main() {
    let app = Router::new().route("/", get(handler));
    let listener = tokio::net::TcpListener::bind("127.0.0.1:3000").await.unwrap();
    println!("Listening on 127.0.0.1:3000");
    axum::serve(listener, app).await.unwrap();
}

async fn handler() -> &'static str {
    "Hello from Trading Room API"
}
\`\`\`

### What Each Line Does

- \`use axum::{routing::get, Router}\` — Import the router and \`get\` for GET handlers
- \`#[tokio::main]\` — Macro that wraps \`main\` in \`tokio::runtime::Runtime::new()...block_on(...)\`; required for async \`main\`
- \`Router::new().route("/", get(handler))\` — Creates a router; \`route\` registers \`GET /\` to call \`handler\`
- \`TcpListener::bind("127.0.0.1:3000")\` — Binds to localhost port 3000; \`.await\` because it's async
- \`axum::serve(listener, app)\` — Serves the app on the listener; handles HTTP
- \`async fn handler()\` — Handler must be \`async\`; returns a response (here, a string)

## Step 4: Create .env.example

Create \`trading-room-api/.env.example\`:

\`\`\`
DATABASE_URL=postgres://user:password@localhost:5432/trading_room
PORT=3000
\`\`\`

This documents required env vars without committing secrets.

## Expected Output

\`\`\`bash
cargo run
\`\`\`

You should see:

\`\`\`
   Compiling trading-room-api v0.1.0 (...)
   Compiling ...
    Finished dev [unoptimized + debuginfo] target(s)
     Running \`target/debug/trading-room-api\`
Listening on 127.0.0.1:3000
\`\`\`

Visit \`http://127.0.0.1:3000\` in a browser. You should see: \`Hello from Trading Room API\`.

## Git Checkpoint

\`\`\`bash
cd trading-room-api
git init
git add .
git commit -m "Add Rust Axum hello-world server"
\`\`\`
`;export{n as default};
