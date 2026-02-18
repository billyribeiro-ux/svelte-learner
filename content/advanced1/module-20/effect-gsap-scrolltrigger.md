---
title: $effect for GSAP and ScrollTrigger
module: 20
order: 1
concepts:
  - $effect teardown for third-party libs
  - gsap.context and ctx.revert()
  - ScrollTrigger.kill on unmount
---

## Overview

GSAP and ScrollTrigger create listeners and DOM references. If you navigate away without cleaning up, those listeners stay—causing memory leaks, errors, or orphaned animations. Use `$effect` with a teardown that calls `ctx.revert()` from `gsap.context()` so all ScrollTrigger instances are killed on unmount.

## Step 1: Install GSAP

```bash
pnpm add gsap
```

## Step 2: Create AnimatedSection Component

Create `trading-room/src/lib/components/AnimatedSection.svelte` with this **entire** contents:

```svelte
<script lang="ts">
  import gsap from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';

  gsap.registerPlugin(ScrollTrigger);

  let { children } = $props();
  let el: HTMLDivElement;

  $effect(() => {
    if (!el || typeof window === 'undefined') return;

    const ctx = gsap.context(() => {
      gsap.from(el, {
        y: 40,
        opacity: 0,
        duration: 0.6,
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      });
    });

    return () => ctx.revert();
  });
</script>

<div bind:this={el}>
  {@render children?.()}
</div>
```

### What Each Part Does

- `gsap.context(() => { ... })` — Groups animations so we can revert all at once
- `ctx.revert()` — Kills all ScrollTrigger instances; prevents orphans after route change
- `return () => ctx.revert()` — Teardown: runs when component unmounts or `$effect` re-runs

## Step 3: Use in a Page

```svelte
<script lang="ts">
  import AnimatedSection from '$lib/components/AnimatedSection.svelte';
</script>

<AnimatedSection>
  <h2>Fade in on scroll</h2>
  <p>This section animates when it enters the viewport.</p>
</AnimatedSection>
```

## Expected Output

- Section fades in and slides up when scrolled into view
- Navigating away cleans up; no orphaned ScrollTrigger instances

## Hands-On Checklist

1. [ ] Install gsap
2. [ ] Create AnimatedSection with gsap.context and revert in $effect teardown
3. [ ] Use on a page; verify animation and cleanup

## Git Checkpoint

```bash
git add src/lib/components/AnimatedSection.svelte
git commit -m "Add $effect GSAP ScrollTrigger with teardown"
```

---

**Next up:** animate:flip for sortable watchlist.
