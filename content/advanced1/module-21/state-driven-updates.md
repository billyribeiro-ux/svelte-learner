---
title: $state-Driven Updates
module: 21
order: 4
concepts:
  - $derived for geometry when ohlcv changes
  - Reactive updates without full rebuild
---

## Overview

When WebSocket pushes new OHLCV data, update `$state` (or props). Use `$derived` to compute geometry/positions from ohlcv. Threlte and Svelte react; the 3D chart refreshes without a full scene rebuild.

## Step 1: Lift ohlcv to Parent State

In the page or Chart3D parent:

```svelte
<script lang="ts">
  let ohlcv = $state([
    { open: 100, high: 105, low: 98, close: 102, volume: 1000 },
    { open: 102, high: 108, low: 101, close: 106, volume: 1200 },
  ]);

  // Simulate WebSocket update
  function addCandle() {
    const last = ohlcv[ohlcv.length - 1];
    ohlcv = [...ohlcv, {
      open: last.close,
      high: last.close + 5,
      low: last.close - 2,
      close: last.close + 3,
      volume: 1100,
    }];
  }
</script>

<Chart3D ohlcv={ohlcv} />
<button onclick={addCandle}>Add candle</button>
```

## Step 2: Use $derived in Candlestick3D

Ensure Candlestick3D uses `$derived` for range/positions so it reacts to ohlcv changes:

```svelte
const maxPrice = $derived(Math.max(...ohlcv.flatMap(c => [c.high, c.low]), 0.01));
const minPrice = $derived(Math.min(...ohlcv.flatMap(c => [c.high, c.low]), 0));
const range = $derived(maxPrice - minPrice || 1);
```

The `{#each ohlcv}` and `@const` expressions already re-run when ohlcv changes. No extra work needed for the loop.

## Step 3: VolumeSurface $effect

VolumeSurface updates geometry in `$effect` when `volumes` changes. Ensure the parent passes `ohlcv.map(c => c.volume)` so it stays in sync:

```svelte
<VolumeSurface volumes={ohlcv.map(c => c.volume)} />
```

## Expected Output

- Adding a candle (or receiving WebSocket data) updates the 3D chart
- No full scene rebuild; Threlte/Three.js update existing meshes

## Hands-On Checklist

1. [ ] Lift ohlcv to reactive state
2. [ ] Pass ohlcv to Candlestick3D and VolumeSurface
3. [ ] Simulate WebSocket update; verify chart refreshes

## Git Checkpoint

```bash
git add src/lib/components/Chart3D.svelte src/routes/
git commit -m "Add $state-driven 3D updates"
```

---

**Next up:** GSAP camera fly-through.
