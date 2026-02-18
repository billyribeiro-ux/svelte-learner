---
title: tick() for Chart Interpolation
module: 20
order: 5
concepts:
  - tick() from svelte
  - Run before paint
  - Smooth price interpolation
---

## Overview

`tick()` returns a promise that resolves after Svelte has applied pending state changes to the DOM—but before the browser paints. Use it to update an interpolated value (e.g., `currentPrice` → `targetPrice`) so the chart animates smoothly in one frame instead of jumping.

## Step 1: Create PriceChart with tick() Interpolation

Create `trading-room/src/lib/components/PriceChart.svelte` with this **entire** contents:

```svelte
<script lang="ts">
  import { tick } from 'svelte';

  let { targetPrice = $bindable(100) } = $props();
  let currentPrice = $state(100);
  let lastTarget = 100;

  async function lerpTowardTarget() {
    const step = 0.15;
    const diff = targetPrice - currentPrice;
    if (Math.abs(diff) < 0.01) {
      currentPrice = targetPrice;
      return;
    }
    currentPrice += diff * step;
    await tick();
    requestAnimationFrame(lerpTowardTarget);
  }

  $effect(() => {
    if (targetPrice !== lastTarget) {
      lastTarget = targetPrice;
      lerpTowardTarget();
    }
  });
</script>

<div class="chart">
  <div class="price" style="--price: {currentPrice};">${currentPrice.toFixed(2)}</div>
</div>

<style>
  .price {
    font-variant-numeric: tabular-nums;
  }
</style>
```

### What Each Part Does

- `tick()` — Waits for Svelte to flush DOM updates
- `requestAnimationFrame(lerpTowardTarget)` — Runs interpolation on the next frame, before paint
- Lerp (linear interpolation) — `current += (target - current) * 0.15` for smooth approach

## Step 2: Simpler Interpolation with tick() Before Paint

For a single update (e.g., one price change), use `tick()` before reading layout:

```svelte
<script lang="ts">
  import { tick } from 'svelte';

  let targetPrice = $state(100);
  let displayPrice = $state(100);

  async function updatePrice(newPrice: number) {
    targetPrice = newPrice;
    await tick(); // DOM updated with targetPrice
    // Now interpolate displayPrice toward targetPrice in requestAnimationFrame
    displayPrice = targetPrice; // or lerp over multiple frames
  }
</script>
```

For smooth multi-frame animation, the `lerpTowardTarget` loop above is the pattern.

## Step 3: Use in a Page

```svelte
<script lang="ts">
  import PriceChart from '$lib/components/PriceChart.svelte';
  let price = 100;
</script>

<PriceChart bind:targetPrice={price} />
<button onclick={() => price = 150}>Set 150</button>
```

## Expected Output

- Price updates interpolate smoothly instead of jumping
- `tick()` ensures state is committed before the next animation frame

## Hands-On Checklist

1. [ ] Create PriceChart with targetPrice and interpolated currentPrice
2. [ ] Use tick() in the animation loop
3. [ ] Verify smooth transitions when targetPrice changes

## Git Checkpoint

```bash
git add src/lib/components/PriceChart.svelte
git commit -m "Add tick() for chart interpolation"
```
