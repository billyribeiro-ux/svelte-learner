const n=`---
title: $derived for Cascading Options
module: 27
order: 1
concepts:
  - $derived availableColors from trim
  - Cascading: trim unlocks colors
---

## Key Concepts

- **$derived** — availableColors = f(trim); when trim changes, colors update
- **config.svelte.ts** — $state for trim, color; $derived for available options

## Step 1: Config Store

Create store with $state trim, color; $derived availableColors, availableOptions based on trim.

## Expected Output

- Selecting trim updates available colors

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add $derived cascading options"
\`\`\`
`;export{n as default};
