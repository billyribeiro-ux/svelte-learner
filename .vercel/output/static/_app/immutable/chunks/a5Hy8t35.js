const n=`---
title: View Transitions API
module: 20
order: 4
concepts:
  - onNavigate from $app/navigation
  - document.startViewTransition
  - view-transition-name for shared elements
---

## Key Concepts

- **View Transitions** — Browser API: capture old page, update DOM, animate between
- **onNavigate** — SvelteKit hook; wrap navigation in \`startViewTransition\`

## Step 1: Root Layout

In \`+layout.svelte\`, add \`onNavigate\` that wraps the navigation in \`document.startViewTransition\` (with fallback if unavailable).

## Step 2: Shared Element

On dashboard chart page, add \`view-transition-name: chart-header\` to the header. Same name on detail page for shared-element transition.

## Expected Output

- Page transitions animate (crossfade or shared element)
- Safari/Firefox: instant (no API)

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add View Transitions API"
\`\`\`
`;export{n as default};
