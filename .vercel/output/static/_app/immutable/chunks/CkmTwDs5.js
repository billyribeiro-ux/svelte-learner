const e=`---
title: Reconnection with Exponential Backoff
module: 19
order: 5
concepts:
  - Exponential backoff (1s, 2s, 4s, max 30s)
  - ws.onclose handler
  - Reset backoff on success
---

## Key Concepts

- **Exponential backoff** — Wait 1s, then 2s, then 4s, etc. Avoids hammering a down server
- **onclose** — WebSocket fires \`onclose\` when connection drops; we retry after delay

## Step 1: Add Reconnect Logic

In the \`$effect\`, add \`onclose\` handler. When closed (and not intentional disconnect), schedule reconnect with \`setTimeout\`. Double the delay each time, cap at 30s. Reset to 1s after successful connection.

## Expected Output

- Killing the server causes client to retry with increasing delays
- Restarting server causes reconnect; delay resets after success

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add WebSocket reconnection with exponential backoff"
\`\`\`
`;export{e as default};
