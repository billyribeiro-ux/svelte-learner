---
title: Svelte WebSocket Client with $effect
module: 19
order: 4
concepts:
  - WebSocket in browser
  - $effect for setup/cleanup
  - Reactive price updates
---

## Overview

Build a Svelte 5 component that connects to the Trading Room WebSocket, sends `Subscribe`/`Unsubscribe`, and displays incoming `PriceUpdate` messages. Use `$effect` for connection setup and cleanup (disconnect when the component unmounts).

## File Paths

```
trading-room/src/lib/
├── components/
│   └── PriceTicker.svelte
└── stores/
    └── wsPrices.ts  (optional: shared state)
```

## Step 1: Create PriceTicker Component

Create `trading-room/src/lib/components/PriceTicker.svelte` with this **entire** contents:

```svelte
<script lang="ts">
  let { symbols = $bindable(['AAPL']) }: { symbols?: string[] } = $props();
  let prices = $state<Record<string, { price: number; ts: string }>>({});
  let status = $state<'connecting' | 'connected' | 'disconnected'>('connecting');

  const WS_URL = 'ws://localhost:3000/ws';

  $effect(() => {
    const ws = new WebSocket(WS_URL);

    ws.onopen = () => {
      status = 'connected';
      symbols.forEach((s) => {
        ws.send(JSON.stringify({ type: 'Subscribe', symbol: s }));
      });
    };

    ws.onmessage = (event) => {
      try {
        const msg = JSON.parse(event.data);
        if (msg.type === 'PriceUpdate') {
          prices = { ...prices, [msg.symbol]: { price: msg.price, ts: msg.ts } };
        }
      } catch (_) {}
    };

    ws.onclose = () => { status = 'disconnected'; };
    ws.onerror = () => { status = 'disconnected'; };

    return () => {
      ws.close();
    };
  });
</script>

<div class="ticker">
  <span class="status" class:connected={status === 'connected'}>{status}</span>
  <div class="prices">
    {#each Object.entries(prices) as [symbol, data] (symbol)}
      <div class="price-row">
        <span class="symbol">{symbol}</span>
        <span class="price">${data.price.toFixed(2)}</span>
      </div>
    {/each}
  </div>
</div>

<style>
  .ticker { padding: var(--space-4); border: 1px solid #ddd; border-radius: 8px; }
  .status { font-size: 0.75rem; }
  .status.connected { color: green; }
  .price-row { display: flex; justify-content: space-between; gap: 1rem; }
</style>
```

### What Each Part Does

- `$effect` — Runs when the component mounts; return function runs on cleanup (unmount)
- `ws.send(JSON.stringify(...))` — Sends Subscribe for each symbol on connect
- `prices = { ...prices, [msg.symbol]: ... }` — Reactive update; triggers re-render
- `return () => ws.close()` — Cleanup: close WebSocket when component unmounts

## Step 2: Use in a Page

In `trading-room/src/routes/+page.svelte`:

```svelte
<script lang="ts">
  import PriceTicker from '$lib/components/PriceTicker.svelte';
</script>

<h1>Trading Room</h1>
<PriceTicker symbols={['AAPL', 'MSFT']} />
```

## Step 3: Configure Vite Proxy (if needed)

If the API runs on a different port, ensure the WebSocket URL is correct. For `ws://localhost:3000/ws`, no proxy needed if the API runs on 3000. If the frontend is served from a different origin, CORS for WebSocket is handled by the server (same origin or explicit upgrade).

## Expected Output

- Page shows "connecting" then "connected"
- Prices appear as PriceUpdate messages arrive (use the broadcast-test endpoint to simulate)

## Hands-On Checklist

1. [ ] Create PriceTicker.svelte
2. [ ] Add to a page
3. [ ] Run API and frontend; verify connection
4. [ ] Trigger broadcast-test and see price update

## Git Checkpoint

```bash
git add src/lib/components/PriceTicker.svelte src/routes/+page.svelte
git commit -m "Add Svelte WebSocket client with $effect"
```

---

**Next up:** Reconnection with Exponential Backoff.
