---
title: 3D Candlestick Geometry
module: 21
order: 2
concepts:
  - BufferGeometry for OHLC bars
  - $props() for data
  - BoxGeometry or custom geometry
---

## Overview

Render OHLC candlesticks as 3D boxes. Each candle is a mesh: x = bar index, y = mid of open/close, height = |close - open|, color = green (up) or red (down). Use `BoxGeometry` for simplicity, or `BufferGeometry` for many bars.

## Step 1: Define OHLCV Type

In `PriceChart3D.svelte` or a shared types file:

```typescript
export interface OHLCV {
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}
```

## Step 2: Create Candlestick3D Component

Create `trading-room/src/lib/components/Candlestick3D.svelte`. This component must be used **inside** a Threlte `Canvas` (e.g., inside `Chart3D.svelte`):

```svelte
<script lang="ts">
  import { T } from '@threlte/core';

  interface OHLCV {
    open: number;
    high: number;
    low: number;
    close: number;
    volume: number;
  }

  let { ohlcv = [] }: { ohlcv: OHLCV[] } = $props();

  const barWidth = 0.8;
  const maxPrice = $derived(Math.max(...ohlcv.flatMap(c => [c.high, c.low]), 0.01));
  const minPrice = $derived(Math.min(...ohlcv.flatMap(c => [c.high, c.low]), 0));
  const range = $derived(maxPrice - minPrice || 1);
</script>

{#each ohlcv as c, i}
  {@const isUp = c.close >= c.open}
  {@const bodyBottom = Math.min(c.open, c.close)}
  {@const bodyTop = Math.max(c.open, c.close)}
  {@const bodyHeight = Math.max(bodyTop - bodyBottom, 0.01)}
  {@const x = (i - ohlcv.length / 2) * barWidth * 1.2}
  {@const midY = (bodyBottom + bodyTop) / 2}
  {@const normY = ((midY - minPrice) / range) * 4 - 2}
  {@const h = Math.max((bodyHeight / range) * 4, 0.05)}
  <T.Mesh position={[x, normY, 0]}>
    <T.BoxGeometry args={[barWidth, h, 0.5]} />
    <T.MeshStandardMaterial color={isUp ? '#22c55e' : '#ef4444'} />
  </T.Mesh>
{/each}
```

### What Each Part Does

- `T.Mesh` — Threlte wrapper for Three.js Mesh
- `position={[x, normY, 0]}` — Center each bar at its x-index; y normalized to -2..2
- `boxGeometry args={[barWidth, h, 0.5]}` — Width, height (body), depth
- Green/red — Up candle = close ≥ open

## Step 3: Add to Chart3D

```svelte
<Canvas ...>
  <OrbitControls />
  <scene>
    <Candlestick3D ohlcv={sampleData} />
  </scene>
</Canvas>
```

Use sample data: `[{ open: 100, high: 105, low: 98, close: 102, volume: 1000 }, ...]`

## Expected Output

- 3D candlestick chart renders with green (up) and red (down) bars

## Hands-On Checklist

1. [ ] Create Candlestick3D with OHLCV props
2. [ ] Compute position/height from open, high, low, close
3. [ ] Add to Chart3D; test with sample data

## Git Checkpoint

```bash
git add src/lib/components/Candlestick3D.svelte
git commit -m "Add 3D candlestick geometry"
```

---

**Next up:** Volume Surface.
</think>

<｜tool▁calls▁begin｜><｜tool▁call▁begin｜>
WebSearch