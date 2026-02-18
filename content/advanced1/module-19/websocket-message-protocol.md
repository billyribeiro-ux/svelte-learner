---
title: WebSocket Message Protocol
module: 19
order: 2
concepts:
  - JSON message types
  - serde Serialize/Deserialize
  - Match on message type
---

## Overview

Define a JSON protocol for the Trading Room WebSocket: client sends `Subscribe`/`Unsubscribe`; server sends `PriceUpdate` or `Subscribed`/`Unsubscribed`. Use `#[serde(tag = "type")]` for message discrimination.

## Step 1: Create Protocol Module

Create `trading-room-api/src/ws/protocol.rs` with this **entire** contents:

```rust
use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(tag = "type")]
pub enum ClientMessage {
    Subscribe { symbol: String },
    Unsubscribe { symbol: String },
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(tag = "type")]
pub enum ServerMessage {
    PriceUpdate {
        symbol: String,
        price: f64,
        ts: String,
    },
    Subscribed { symbol: String },
    Unsubscribed { symbol: String },
    Error { message: String },
}
```

### What Each Part Does

- `#[serde(tag = "type")]` — JSON uses a `"type"` field; value picks the enum variant
- `ClientMessage::Subscribe` → `{"type":"Subscribe","symbol":"AAPL"}`
- `ServerMessage::PriceUpdate` → `{"type":"PriceUpdate","symbol":"AAPL","price":185.5,"ts":"2024-01-18T12:00:00Z"}`

## Step 2: Create ws/mod.rs and Move Handler

Create directory `trading-room-api/src/ws/` and add `mod.rs`. Remove the old `ws.rs` file.

`ws/mod.rs`:

```rust
mod protocol;
pub use protocol::{ClientMessage, ServerMessage};

use axum::{
    extract::ws::{Message, WebSocket, WebSocketUpgrade},
    response::IntoResponse,
};
use serde_json;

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
                if let Ok(client_msg) = serde_json::from_str::<ClientMessage>(&text) {
                    match client_msg {
                        ClientMessage::Subscribe { symbol } => {
                            let response = ServerMessage::Subscribed { symbol: symbol.clone() };
                            if let Ok(json) = serde_json::to_string(&response) {
                                let _ = socket.send(Message::Text(json)).await;
                            }
                        }
                        ClientMessage::Unsubscribe { symbol } => {
                            let response = ServerMessage::Unsubscribed { symbol: symbol.clone() };
                            if let Ok(json) = serde_json::to_string(&response) {
                                let _ = socket.send(Message::Text(json)).await;
                            }
                        }
                    }
                }
            }
            Message::Ping(data) => {
                let _ = socket.send(Message::Pong(data)).await;
            }
            Message::Close(_) => return,
            _ => {}
        }
    }
}
```

## Step 3: Update main.rs

Change `mod ws;` to load the `ws` module (now a directory). The route stays:

```rust
.route("/ws", get(ws::ws_handler))
```

No other changes needed.

## Step 4: Test

```bash
cargo run
websocat ws://127.0.0.1:3000/ws
```

Send: `{"type":"Subscribe","symbol":"AAPL"}`  
Expect: `{"type":"Subscribed","symbol":"AAPL"}`

## Hands-On Checklist

1. [ ] Create `ws/protocol.rs` with ClientMessage and ServerMessage
2. [ ] Create `ws/mod.rs` with handler that parses ClientMessage and sends ServerMessage
3. [ ] Remove old `ws.rs` (or replace its contents with `pub use ws::*` if you kept a wrapper)
4. [ ] Test Subscribe/Unsubscribe

## Git Checkpoint

```bash
git add src/ws/
git commit -m "Add WebSocket message protocol"
```

---

**Next up:** Broadcast with Tokio Channels—send PriceUpdate to all subscribed clients.
