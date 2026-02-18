const t=`---
title: animate:flip for Sortable Watchlist
module: 20
order: 2
concepts:
  - animate:flip from svelte/animate
  - Keyed each block
  - FLIP: First, Last, Invert, Play
---

## Key Concepts

- **animate:flip** — Animates elements when their position changes in a keyed \`{#each}\`
- **Key** — Must use \`(item.id)\` or similar so Svelte tracks identity

## Step 1: WatchlistItem with animate:flip

Each item in \`{#each items as item (item.id)}\` gets \`animate:flip={{ duration: 200 }}\`. Reordering the array triggers smooth transitions.

## Expected Output

- Drag to reorder; items animate to new positions

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add animate:flip for sortable watchlist"
\`\`\`
`;export{t as default};
