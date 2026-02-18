---
title: Broadcast with Tokio Channels
module: 19
order: 3
concepts:
  - tokio::sync::broadcast
  - Subscribe pattern
  - Send to multiple clients
---

## Overview

Use `tokio::sync::broadcast` to send `PriceUpdate` (or any JSON) to all connected WebSocket clients. Each handler subscribes to the channel; when the server broadcasts a message, every subscriber receives it. In production, a price-feed task would push to the channel; for now we'll add a test endpoint that broadcasts a mock update.

## Step 1: Add futures-util for Stream/Sink

```bash
cargo add futures-util
```

## Step 2: Create Shared State with broadcast Sender

Create `trading-room-api/src/state.rs`:

```rust
use tokio::sync::broadcast;
use sqlx::PgPool;

pub struct AppState {
    pub pool: PgPool,
    pub ws_tx: broadcast::Sender<String>,
}
```

## Step 3: Update main.rs

Replace `with_state(pool)` with `with_state(AppState { ... })`:

```rust
mod state;
use state::AppState;

let (ws_tx, _) = broadcast::channel::<String>(256);

let app = Router::new()
    .route("/", get(handler))
    .route("/ws", get(ws::ws_handler))
    .route("/health", get(get_health))
    .route("/api/symbols", get(get_symbols))
    .route("/api/ohlcv/:symbol", get(get_ohlcv))
    .route("/api/watchlist", get(get_watchlist).post(add_to_watchlist))
    .route("/api/watchlist/:symbol_id", delete(remove_from_watchlist))
    .layer(TraceLayer::new_for_http())
    .layer(cors)
    .with_state(AppState {
        pool,
        ws_tx,
    });
```

## Step 4: Update handlers to Use AppState

Handlers that use `State<PgPool>` must change to `State<AppState>` and use `state.pool`. Update `handlers.rs`:

```rust
pub async fn get_symbols(State(state): State<crate::state::AppState>) -> Json<Vec<Symbol>> {
    let symbols = sqlx::query_as::<_, Symbol>(...)
        .fetch_all(&state.pool)
        ...
}
```

Apply the same pattern to `get_ohlcv`, `get_watchlist`, `add_to_watchlist`, `remove_from_watchlist`, `get_health`.

## Step 5: Update ws_handler to Receive State and Subscribe to Channel

In `ws/mod.rs`, add:

```rust
use axum::extract::State;
use crate::state::AppState;
use futures_util::{SinkExt, StreamExt};

pub async fn ws_handler(
    ws: WebSocketUpgrade,
    State(state): State<AppState>,
) -> impl IntoResponse {
    ws.on_upgrade(move |socket| handle_socket(socket, state))
}

async fn handle_socket(socket: WebSocket, state: AppState) {
    let (mut ws_sink, mut ws_stream) = socket.split();
    let mut rx = state.ws_tx.subscribe();

    let mut recv_task = tokio::spawn(async move {
        while let Ok(msg) = rx.recv().await {
            if ws_sink.send(Message::Text(msg)).await.is_err() {
                break;
            }
        }
    });

    while let Some(Ok(msg)) = ws_stream.next().await {
        if let Message::Text(text) = msg {
            if let Ok(ClientMessage::Subscribe { symbol }) = serde_json::from_str(&text) {
                let response = ServerMessage::Subscribed { symbol };
                if let Ok(json) = serde_json::to_string(&response) {
                    let _ = state.ws_tx.send(json);
                }
            }
        }
    }

    recv_task.abort();
}
```

**Note:** The `recv_task` receives from the broadcast channel and forwards to the WebSocket. The main loop handles client messages. To broadcast a PriceUpdate, any code with `state.ws_tx` can call `state.ws_tx.send(json)`.

## Step 6: Add Test Broadcast Endpoint (Optional)

Add a GET route that broadcasts a mock PriceUpdate so you can test:

```rust
.route("/api/broadcast-test", get(broadcast_test))
```

```rust
pub async fn broadcast_test(State(state): State<AppState>) -> &'static str {
    let msg = ServerMessage::PriceUpdate {
        symbol: "AAPL".to_string(),
        price: 185.50,
        ts: chrono::Utc::now().to_rfc3339(),
    };
    let _ = state.ws_tx.send(serde_json::to_string(&msg).unwrap());
    "Broadcast sent"
}
```

Visit `http://127.0.0.1:3000/api/broadcast-test` while connected via websocat to see the message.

## Hands-On Checklist

1. [ ] Create `state.rs` with AppState
2. [ ] Update main.rs with broadcast channel and AppState
3. [ ] Update handlers to use `State<AppState>` and `state.pool`
4. [ ] Update ws handler to subscribe to channel and forward to socket
5. [ ] (Optional) Add broadcast-test endpoint

## Git Checkpoint

```bash
git add src/state.rs src/ws src/handlers.rs src/main.rs
git commit -m "Add broadcast channel for WebSocket"
```

---

**Next up:** Svelte WebSocket Client with $effect.
