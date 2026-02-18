const e=`---
title: Message Protocol
module: 19
order: 2
concepts:
  - JSON message types
  - serde Serialize/Deserialize
  - Match on message type
---

## Key Concepts

- **Protocol** — Define message shapes: \`Subscribe\`, \`Unsubscribe\`, \`PriceUpdate\`
- **serde** — Serialize/deserialize JSON for wire format

## Step 1: Define Structs

Create \`src/ws/protocol.rs\` with \`Subscribe { symbol }\`, \`Unsubscribe { symbol }\`, \`PriceUpdate { symbol, price, ts }\`. Use \`#[serde(tag = "type")]\` for discrimination.

## Step 2: Parse in Handler

In the message loop, parse incoming text as JSON, match on type, and act (e.g. add to subscription set).

## Expected Output

- Client sends \`{"type":"Subscribe","symbol":"AAPL"}\`; server tracks subscription
- Server sends \`{"type":"PriceUpdate","symbol":"AAPL","price":185.5,"ts":"..."}\`

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add WebSocket message protocol"
\`\`\`
`;export{e as default};
