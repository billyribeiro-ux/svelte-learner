const e=`---
title: Broadcast with Tokio Channels
module: 19
order: 3
concepts:
  - tokio::sync::broadcast
  - BroadcastGroup pattern
  - Send to all connected clients
---

## Key Concepts

- **broadcast channel** — Multiple receivers; each gets a copy of messages
- **BroadcastGroup** — On connect, client subscribes; price updates are sent to the channel

## Step 1: Create broadcast module

Create \`src/ws/broadcast.rs\` with a \`BroadcastGroup\` that holds a \`broadcast::Sender<PriceUpdate>\`. Spawn a task that receives from a source (e.g. mock or real feed) and sends to the channel.

## Step 2: Integrate with ws handler

Each WebSocket connection subscribes to the broadcast receiver. When a \`PriceUpdate\` is received, send it as JSON to the client.

## Expected Output

- Multiple clients connect; all receive the same price updates
- Simulated feed sends updates every second

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add broadcast for price updates"
\`\`\`
`;export{e as default};
