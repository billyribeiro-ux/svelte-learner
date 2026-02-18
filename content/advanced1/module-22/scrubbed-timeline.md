---
title: Scrubbed Timeline
module: 22
order: 2
concepts:
  - scrub: true
  - Scroll-driven animation progress
---

## Overview

Set `scrub: true` on ScrollTrigger to tie animation progress to scroll position. As the user scrolls, the timeline advances; scrolling back rewinds it. Great for onboarding or step-by-step reveals.

## Step 1: Create OnboardingReveal Component

Create `trading-room/src/lib/components/OnboardingReveal.svelte`:

```svelte
<script lang="ts">
  import gsap from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';
  import { onMount } from 'svelte';

  gsap.registerPlugin(ScrollTrigger);

  let container: HTMLDivElement;
  let step1: HTMLDivElement;
  let step2: HTMLDivElement;
  let step3: HTMLDivElement;

  onMount(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: 'top 80%',
        end: 'bottom 20%',
        scrub: 1,
      },
    });

    tl.from(step1, { opacity: 0, y: 30, duration: 0.5 }, 0)
      .from(step2, { opacity: 0, y: 30, duration: 0.5 }, 0.3)
      .from(step3, { opacity: 0, y: 30, duration: 0.5 }, 0.6);

    return () => ScrollTrigger.getAll().forEach(t => t.kill());
  });
</script>

<div class="onboarding" bind:this={container}>
  <div class="step" bind:this={step1}>Step 1: Connect your data</div>
  <div class="step" bind:this={step2}>Step 2: Configure alerts</div>
  <div class="step" bind:this={step3}>Step 3: Start trading</div>
</div>

<style>
  .onboarding { padding: 4rem 2rem; }
  .step { margin-bottom: 2rem; font-size: 1.25rem; }
</style>
```

### What Each Part Does

- `scrub: 1` — Animation progress tied to scroll; 1 = 1 second to catch up (smoother). Use `true` for instant.
- `start: 'top 80%'` — Timeline starts when container top hits 80% of viewport
- `end: 'bottom 20%'` — Timeline ends when container bottom hits 20%
- `tl.from(..., 0.3)` — Third parameter is position on timeline; stagger the reveals

## Expected Output

- Scrolling through the section reveals steps in sequence
- Scrolling back rewinds the animation

## Hands-On Checklist

1. [ ] Create OnboardingReveal with GSAP timeline
2. [ ] Add scrollTrigger with scrub: true
3. [ ] Stagger step animations on the timeline

## Git Checkpoint

```bash
git add src/lib/components/OnboardingReveal.svelte
git commit -m "Add scrubbed timeline"
```

---

**Next up:** prefers-reduced-motion.
