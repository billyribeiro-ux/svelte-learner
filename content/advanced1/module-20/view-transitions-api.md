---
title: View Transitions API
module: 20
order: 4
concepts:
  - onNavigate from $app/navigation
  - document.startViewTransition
  - view-transition-name for shared elements
---

## Overview

The View Transitions API captures the old page state, updates the DOM, then animates between the two. In SvelteKit, use `onNavigate` to wrap navigation in `document.startViewTransition`. Add `view-transition-name` to elements that should morph across pages (shared-element transitions). Falls back to instant navigation where unsupported (Safari, older Firefox).

## Step 1: Add onNavigate to Root Layout

Edit `trading-room/src/routes/+layout.svelte`:

```svelte
<script lang="ts">
  import { onNavigate } from '$app/navigation';
  import '../app.css';

  let { children } = $props();

  onNavigate((navigation) => {
    if (typeof document === 'undefined' || !document.startViewTransition) return;

    return new Promise<void>((resolve) => {
      document.startViewTransition(async () => {
        resolve(); // Let SvelteKit proceed with the DOM update
        await navigation.complete; // Wait for navigation to finish
      });
    });
  });
</script>

<svelte:head>
  <title>Trading Room — Real-Time Analytics</title>
</svelte:head>

{@render children?.()}
```

### What Each Part Does

- `onNavigate` — SvelteKit hook; runs before navigation completes
- `document.startViewTransition(async () => {...})` — Captures current state, runs callback (DOM update), captures new state, animates between
- `navigation.complete` — Promise that resolves when SvelteKit has finished the navigation
- `return transition.finished` — Tells SvelteKit to wait for the animation before finishing

## Step 2: Shared Element (Optional)

For a chart header that morphs from list to detail page, add the same `view-transition-name` on both pages.

**Dashboard page** (`/dashboard`):

```svelte
<h2 style="view-transition-name: chart-header;">Chart Header</h2>
```

**Detail page** (`/dashboard/AAPL`):

```svelte
<h2 style="view-transition-name: chart-header;">AAPL Chart</h2>
```

The browser will morph the element between the two positions. Use unique names per shared element (e.g., `chart-header`, `symbol-{id}`).

## Step 3: Fallback

Where `document.startViewTransition` is unavailable, `onNavigate` returns `undefined` and navigation proceeds instantly. No polyfill needed.

## Expected Output

- Page transitions crossfade (or morph shared elements) in Chrome/Edge
- Safari/Firefox: instant navigation (no API)

## Hands-On Checklist

1. [ ] Add onNavigate with startViewTransition to +layout.svelte
2. [ ] (Optional) Add view-transition-name to shared elements
3. [ ] Test navigation in Chrome

## Git Checkpoint

```bash
git add src/routes/+layout.svelte
git commit -m "Add View Transitions API"
```

---

**Next up:** tick() for chart interpolation.
