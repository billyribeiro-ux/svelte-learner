const n=`---
title: transition:fly and transition:fade
module: 20
order: 3
concepts:
  - transition:fly from svelte/transition
  - transition:fade
  - {#if} blocks trigger transitions
---

## Key Concepts

- **transition:fly** — Element flies in/out (e.g. from top)
- **transition:fade** — Opacity fade

## Step 1: Toast and Modal

Create Toast with \`transition:fly\`; Modal overlay with \`transition:fade\`. Wrap in \`{#if visible}\`.

## Expected Output

- Toast slides in from top when shown
- Modal fades in/out

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add transition:fly and transition:fade"
\`\`\`
`;export{n as default};
