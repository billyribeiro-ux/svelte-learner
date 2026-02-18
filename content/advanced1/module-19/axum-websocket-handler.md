---
title: Axum WebSocket Handler
module: 19
order: 1
concepts:
  - WebSocketUpgrade
  - Message loop
  - socket.recv / socket.send
---

## Overview

Add a WebSocket endpoint to the Trading Room API so the Svelte frontend can receive real-time price updates. Axum's `WebSocketUpgrade` extractor upgrades the HTTP connection to WebSocket.

## File Paths

```
trading-room-api/src/
├── main.rs  (update)
└── ws.rs    (create)
```

## Step 1: Enable WebSocket Feature

Add the `ws` feature to Axum in `Cargo.toml`:

```bash
cargo add axum --features ws
```

Or edit `Cargo.toml`: `axum = { version = "0.7", features = ["json", "ws"] }`

## Step 2: Create the WebSocket Handler

Create `trading-room-api/src/ws.rs` with this **entire** contents:

```rust
use axum::{
    extract::ws::{Message, WebSocket, WebSocketUpgrade},
    response::IntoResponse,
};

pub async fn ws_handler(ws: WebSocketUpgrade) -> impl IntoResponse {
    ws.on_upgrade(handle_socket)
}

async fn handle_socket(mut socket: WebSocket) {
    while let Some(msg) = socket.recv().await {
        let msg = match msg {
            Ok(m) => m,
            Err(_) => return,
        };

        match msg {
            Message::Text(text) => {
                if socket.send(Message::Text(text)).await.is_err() {
                    return;
                }
            }
            Message::Ping(data) => {
                if socket.send(Message::Pong(data)).await.is_err() {
                    return;
                }
            }
            Message::Close(_) => return,
            _ => {}
        }
    }
}
```

### What Each Part Does

- `WebSocketUpgrade` — Axum extractor for WebSocket upgrade requests
- `ws.on_upgrade(handle_socket)` — Completes upgrade, spawns `handle_socket` with the socket
- `socket.recv().await` — Receives next message; `None` when connection closes
- `Message::Ping`/`Pong` — Keepalive; reply with Pong

## Step 3: Add Route to main.rs

Add `mod ws;` and the route:

```rust
mod ws;
// ...
.route("/ws", get(ws::ws_handler))
```

## Step 4: Test with websocat

```bash
cargo run
websocat ws://127.0.0.1:3000/ws
```

Type a message; it should echo back.

## Git Checkpoint

```bash
git add src/ws.rs src/main.rs
git commit -m "Add Axum WebSocket handler"
```

---

**Next up:** Message Protocol—JSON Subscribe/Unsubscribe and PriceUpdate.
