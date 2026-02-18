---
title: prefers-reduced-motion
module: 22
order: 3
concepts:
  - matchMedia('(prefers-reduced-motion: reduce)')
  - Skip or simplify animations
---

## Overview

Users can set an OS preference for reduced motion (accessibility). Check `matchMedia('(prefers-reduced-motion: reduce)').matches` before running GSAP or other animations. If true, skip animations or use instant transitions.

## Step 1: Create motion.ts Helper

Create `trading-room/src/lib/utils/motion.ts`:

```typescript
export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
```

## Step 2: Use in AnimatedSection

Edit `AnimatedSection.svelte` to skip GSAP when reduced motion is preferred:

```svelte
<script lang="ts">
  import gsap from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';
  import { prefersReducedMotion } from '$lib/utils/motion';

  gsap.registerPlugin(ScrollTrigger);

  let { children } = $props();
  let el: HTMLDivElement;

  $effect(() => {
    if (!el || typeof window === 'undefined') return;
    if (prefersReducedMotion()) return; // Skip animation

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

## Step 3: Use in OnboardingReveal

```svelte
onMount(() => {
  if (prefersReducedMotion()) return;

  const tl = gsap.timeline({ ... });
  // ...
});
```

## Step 4: CSS Alternative

For CSS transitions, use the media query:

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

## Expected Output

- With reduced motion on (System Preferences → Accessibility), GSAP animations are skipped
- Content is still visible; no motion

## Hands-On Checklist

1. [ ] Create prefersReducedMotion() helper
2. [ ] Use in AnimatedSection and OnboardingReveal
3. [ ] Test with reduced motion enabled

## Git Checkpoint

```bash
git add src/lib/utils/motion.ts src/lib/components/AnimatedSection.svelte
git commit -m "Add prefers-reduced-motion support"
```

---

**Next up:** Performance with will-change and contain.
