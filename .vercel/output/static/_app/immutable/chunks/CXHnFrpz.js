const e=`---
title: Svelte WebSocket Client with $effect
module: 19
order: 4
concepts:
  - $effect for WebSocket lifecycle
  - Teardown function closes WebSocket
  - $state for connection and messages
---

## Key Concepts

- **$effect** — Runs when component mounts; return a function to run on unmount
- **Teardown** — \`return () => ws.close()\` ensures we don't leak connections

## Why $effect for WebSocket

WebSockets are stateful. We open on mount and close on unmount. \`$effect\` is the right place: it runs once on mount, and the returned teardown runs when the component is destroyed (or when the effect re-runs).

### What Each Line Does

\`\`\`typescript
$effect(() => {
  const ws = new WebSocket(WsUrl);
  ws.onmessage = (e) => { messages = [...messages, JSON.parse(e.data)]; };
  return () => ws.close();
});
\`\`\`

- \`$effect(() => { ... })\` — Runs when the component mounts. Svelte tracks reactive reads inside.
- \`new WebSocket(WsUrl)\` — Opens connection. We do this inside the effect so it runs on the client (effects don't run during SSR).
- \`ws.onmessage = ...\` — When the server sends data, we parse it and append to \`messages\`. Updating \`messages\` triggers a re-render.
- \`return () => ws.close()\` — Teardown: Svelte calls this when the effect is torn down (component unmount or effect re-run). Closing the WebSocket prevents connection leaks.

## Step 1: Create websocket.svelte.ts

Create \`src/lib/stores/websocket.svelte.ts\` with \`$state\` for \`connection\`, \`messages\`; \`$effect\` that opens WebSocket and returns \`() => ws.close()\`.

## Step 2: Use in +page.svelte

Display last message. Use the store in a component; when navigating away, the effect teardown runs and closes the socket.

## Expected Output

- Page shows live price updates from WebSocket
- Navigating away closes the connection (check DevTools Network tab)

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add Svelte WebSocket client with $effect teardown"
\`\`\`
`;export{e as default};
