---
title: animate:flip for Sortable Watchlist
module: 20
order: 2
concepts:
  - animate:flip from svelte/animate
  - Keyed each block
  - FLIP: First, Last, Invert, Play
---

## Overview

`animate:flip` smoothly animates elements when their position changes in a list. Use it with a keyed `{#each}` block so Svelte tracks identity. When you reorder the array (e.g., drag to reorder a watchlist), items animate to their new positions instead of jumping.

## Step 1: Install svelte/animate

The `flip` function is in `svelte/animate`. No extra install—it ships with Svelte.

## Step 2: Create Sortable Watchlist Component

Create `trading-room/src/lib/components/SortableWatchlist.svelte` with this **entire** contents:

```svelte
<script lang="ts">
  import { flip } from 'svelte/animate';
  import { cubicOut } from 'svelte/easing';

  let { items = $bindable([{ id: '1', symbol: 'AAPL' }, { id: '2', symbol: 'MSFT' }]) } = $props();

  function move(from: number, to: number) {
    if (to < 0 || to >= items.length) return;
    const [removed] = items.splice(from, 1);
    items = [...items.slice(0, to), removed, ...items.slice(to)];
  }

  function moveUp(i: number) {
    if (i > 0) move(i, i - 1);
  }

  function moveDown(i: number) {
    if (i < items.length - 1) move(i, i + 1);
  }
</script>

<ul class="watchlist">
  {#each items as item, i (item.id)}
    <li animate:flip={{ duration: 200, easing: cubicOut }}>
      <span class="symbol">{item.symbol}</span>
      <div class="actions">
        <button type="button" onclick={() => moveUp(i)} disabled={i === 0}>↑</button>
        <button type="button" onclick={() => moveDown(i)} disabled={i === items.length - 1}>↓</button>
      </div>
    </li>
  {/each}
</ul>

<style>
  .watchlist { list-style: none; padding: 0; }
  li { display: flex; justify-content: space-between; padding: 0.5rem 1rem; border: 1px solid #ddd; margin-bottom: 0.25rem; border-radius: 4px; }
  .actions { display: flex; gap: 0.25rem; }
</style>
```

**Note:** For reorder-on-drag, use `animate:flip` (Svelte 5 directive). The directive syntax is `animate:flip={{ duration: 200 }}`. In Svelte 5, use:

```svelte
<li animate:flip={{ duration: 200, easing: cubicOut }}>
```

### What Each Part Does

- `(item.id)` — Keyed each: Svelte tracks by id; reordering moves DOM nodes
- `animate:flip` — FLIP animation: records old position, applies new layout, inverts delta, animates
- `duration: 200` — Animation length in ms

## Step 3: Use in a Page

```svelte
<script lang="ts">
  import SortableWatchlist from '$lib/components/SortableWatchlist.svelte';

  let watchlist = [{ id: '1', symbol: 'AAPL' }, { id: '2', symbol: 'MSFT' }, { id: '3', symbol: 'GOOGL' }];
</script>

<SortableWatchlist bind:items={watchlist} />
```

## Expected Output

- Clicking ↑/↓ reorders items with smooth position animation
- Items slide to new positions instead of jumping

## Hands-On Checklist

1. [ ] Create SortableWatchlist with keyed `{#each}`
2. [ ] Add `animate:flip` to list items
3. [ ] Implement move/reorder logic
4. [ ] Test reordering

## Git Checkpoint

```bash
git add src/lib/components/SortableWatchlist.svelte
git commit -m "Add animate:flip for sortable watchlist"
```

---

**Next up:** transition:fly and transition:fade.
