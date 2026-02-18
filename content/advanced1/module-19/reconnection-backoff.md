---
title: Reconnection with Exponential Backoff
module: 19
order: 5
concepts:
  - Exponential backoff
  - Retry on disconnect
  - Jitter to avoid thundering herd
---

## Overview

Add automatic reconnection when the WebSocket disconnects. Use exponential backoff (1s, 2s, 4s, …) with a cap and jitter so many clients don't reconnect at the same moment.

## Step 1: Create Reconnect Logic

Create `trading-room/src/lib/utils/websocket.ts` with this **entire** contents:

```typescript
export function connectWithBackoff(
  url: string,
  opts: {
    onMessage: (data: unknown) => void;
    onStatus: (status: 'connecting' | 'connected' | 'disconnected') => void;
    onOpen?: (ws: WebSocket) => void;
  }
): () => void {
  let ws: WebSocket | null = null;
  let timeoutId: ReturnType<typeof setTimeout>;
  let attempt = 0;
  let cancelled = false;

  const maxDelay = 30000;
  const baseDelay = 1000;

  function delay(): number {
    const exp = Math.min(baseDelay * 2 ** attempt, maxDelay);
    const jitter = exp * 0.1 * Math.random();
    return exp + jitter;
  }

  function connect() {
    if (cancelled) return;
    opts.onStatus('connecting');
    ws = new WebSocket(url);

    ws.onopen = () => {
      attempt = 0;
      opts.onStatus('connected');
      opts.onOpen?.(ws);
    };

    ws.onmessage = (e) => {
      try {
        opts.onMessage(JSON.parse(e.data));
      } catch (_) {}
    };

    ws.onclose = () => {
      opts.onStatus('disconnected');
      if (cancelled) return;
      timeoutId = setTimeout(() => {
        attempt += 1;
        connect();
      }, delay());
    };

    ws.onerror = () => ws?.close();
  }

  connect();

  return () => {
    cancelled = true;
    clearTimeout(timeoutId);
    ws?.close();
  };
}
```

### What Each Part Does

- `2 ** attempt` — Exponential: 1s, 2s, 4s, 8s, ...
- `Math.min(..., maxDelay)` — Cap at 30s
- `jitter` — Random 10% so clients don't all retry at once
- `onOpen?.(ws)` — Callback when connected; use to send Subscribe
- Returned function — Cleanup: cancel retries and close socket

## Step 2: Update PriceTicker to Use connectWithBackoff

Replace the WebSocket logic in `PriceTicker.svelte` with:

```svelte
<script lang="ts">
  import { connectWithBackoff } from '$lib/utils/websocket';

  let { symbols = $bindable(['AAPL']) }: { symbols?: string[] } = $props();
  let prices = $state<Record<string, { price: number; ts: string }>>({});
  let status = $state<'connecting' | 'connected' | 'disconnected'>('connecting');

  const WS_URL = 'ws://localhost:3000/ws';

  $effect(() => {
    const syms = [...symbols];
    const cleanup = connectWithBackoff(WS_URL, {
      onMessage: (msg) => {
        if (msg && typeof msg === 'object' && 'type' in msg && msg.type === 'PriceUpdate' && 'symbol' in msg && 'price' in msg) {
          const m = msg as { symbol: string; price: number; ts?: string };
          prices = { ...prices, [m.symbol]: { price: m.price, ts: m.ts ?? '' } };
        }
      },
      onStatus: (s) => { status = s; },
      onOpen: (ws) => {
        syms.forEach((s) => ws.send(JSON.stringify({ type: 'Subscribe', symbol: s })));
      },
    });
    return cleanup;
  });
</script>
```

## Hands-On Checklist

1. [ ] Create `websocket.ts` with exponential backoff
2. [ ] Update PriceTicker to use it
3. [ ] Add onOpen to send Subscribe
4. [ ] Test: stop API, wait, restart—client should reconnect

## Git Checkpoint

```bash
git add src/lib/utils/websocket.ts src/lib/components/PriceTicker.svelte
git commit -m "Add WebSocket reconnection with exponential backoff"
```
