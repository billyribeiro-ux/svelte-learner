const e=`---
title: Axum WebSocket Handler
module: 19
order: 1
concepts:
  - WebSocketUpgrade
  - tokio-tungstenite
  - Message loop
---

## Key Concepts

- **WebSocketUpgrade** — Axum extractor that upgrades HTTP to WebSocket
- **tokio-tungstenite** — Async WebSocket implementation

## Step 1: Add Dependency

\`\`\`bash
cargo add tokio-tungstenite axum --features axum/ws
\`\`\`

## Step 2: Create ws.rs

Implement \`ws_handler\` that accepts \`WebSocketUpgrade\`, performs the upgrade, and runs a message loop (receive/send).

## Expected Output

- Client can connect to \`ws://localhost:3000/ws\`
- Server echoes or processes messages

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add Axum WebSocket handler"
\`\`\`
`;export{e as default};
