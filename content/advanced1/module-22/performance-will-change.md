---
title: Performance: will-change and contain
module: 22
order: 4
concepts:
  - will-change: transform
  - contain: layout paint
  - Lighthouse audit
---

## Overview

Use `will-change: transform` to hint the browser that an element will be transformed (improves animation performance). Use `contain: layout paint` to isolate layout/paint to that element. Apply sparingly to animated sections; run Lighthouse to target 90+ performance.

## Step 1: Add CSS to Animated Sections

In `app.css` or a scoped style block:

```css
.animated-section {
  will-change: transform;
  contain: layout paint;
}

.pinned-chart {
  will-change: transform;
  contain: layout paint;
}
```

Or on the component:

```svelte
<div class="animated-section" bind:this={el}>
  ...
</div>

<style>
  .animated-section {
    will-change: transform;
    contain: layout paint;
  }
</style>
```

### What Each Part Does

- `will-change: transform` — Browser may promote to own layer; smoother transforms. Use only on elements that will animate; remove when done.
- `contain: layout paint` — Layout and paint are contained; changes don't affect outside. Helps with scroll performance.

## Step 2: Use Sparingly

Don't add to every element. Target:
- Sections with GSAP/ScrollTrigger animations
- Pinned or scrubbed elements
- 3D chart container (Chart3D wrapper)

## Step 3: Run Lighthouse

```bash
# Build and preview
pnpm build && pnpm preview
```

Open Chrome DevTools → Lighthouse → Performance. Target 90+ for Performance score. Check for layout thrashing, long tasks, and animation jank.

## Expected Output

- Smoother scroll-driven and GSAP animations
- Improved Lighthouse performance score

## Hands-On Checklist

1. [ ] Add will-change and contain to animated sections
2. [ ] Run Lighthouse; verify 90+ performance
3. [ ] Remove will-change from elements that don't animate (optional cleanup)

## Git Checkpoint

```bash
git add src/app.css src/lib/components/
git commit -m "Add performance CSS for animations"
```
