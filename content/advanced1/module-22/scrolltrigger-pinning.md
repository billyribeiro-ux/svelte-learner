---
title: ScrollTrigger Pinning
module: 22
order: 1
concepts:
  - pin: true
  - Pin chart while scrolling widgets
---

## Overview

Use GSAP ScrollTrigger's `pin: true` to keep an element fixed while the user scrolls through content below. The pinned chart stays in view; when the pin ends, normal scroll resumes. Useful for dashboard layouts where the chart stays visible while scrolling through a widget list.

## Step 1: Pin Chart Section

In your dashboard page (e.g., `trading-room/src/routes/dashboard/+page.svelte`):

```svelte
<script lang="ts">
  import gsap from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';
  import { onMount } from 'svelte';

  gsap.registerPlugin(ScrollTrigger);

  let chartEl: HTMLDivElement;
  let spacerEl: HTMLDivElement;

  onMount(() => {
    ScrollTrigger.create({
      trigger: chartEl,
      start: 'top top',
      end: 'bottom bottom',
      pin: true,
      pinSpacing: true,
    });
    return () => ScrollTrigger.getAll().forEach(t => t.kill());
  });
</script>

<div class="dashboard">
  <div class="chart-section" bind:this={chartEl}>
    <h2>3D Chart</h2>
    <!-- Chart3D or placeholder -->
  </div>
  <div class="widget-list">
    {#each Array(10) as _, i}
      <div class="widget">Widget {i + 1}</div>
    {/each}
  </div>
</div>

<style>
  .dashboard { max-width: 800px; margin: 0 auto; }
  .chart-section { height: 400px; background: #1a1a2e; color: white; display: flex; align-items: center; justify-content: center; }
  .widget { padding: 2rem; border-bottom: 1px solid #ddd; }
</style>
```

### What Each Part Does

- `trigger: chartEl` — Element that triggers the pin
- `start: 'top top'` — Pin starts when trigger top hits viewport top
- `end: 'bottom bottom'` — Pin ends when trigger bottom hits viewport bottom (or use `endTrigger` for another element)
- `pin: true` — Keeps the element fixed during scroll
- `pinSpacing: true` — Adds spacer so scroll length is preserved

## Step 2: Pin Until Scroller Reaches Spacer

To pin the chart until the user has scrolled past a specific amount of content:

```svelte
ScrollTrigger.create({
  trigger: chartEl,
  start: 'top top',
  endTrigger: spacerEl,
  end: 'bottom top',
  pin: true,
});
```

## Expected Output

- Chart stays in view while scrolling through the widget list
- Pin releases when scroll reaches the end of the pin range

## Hands-On Checklist

1. [ ] Add ScrollTrigger.create with pin: true
2. [ ] Set trigger and start/end
3. [ ] Clean up on unmount (ScrollTrigger.kill)

## Git Checkpoint

```bash
git add src/routes/dashboard/+page.svelte
git commit -m "Add ScrollTrigger pinning"
```

---

**Next up:** Scrubbed timeline.
