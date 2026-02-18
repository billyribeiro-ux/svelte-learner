const e=`---
title: $state-Driven Updates
module: 21
order: 4
concepts:
  - $derived for geometry when ohlcv changes
  - Reactive updates without full rebuild
---

## Key Concepts

- **$derived** — When ohlcv changes, derived geometry updates; Threlte re-renders
- **No full scene rebuild** — Update geometry attributes; Three.js handles it

## Step 1: Refine Components

Use \`$derived\` to compute geometry from ohlcv. When WebSocket pushes new data, state updates and chart refreshes.

## Expected Output

- Real-time data updates the 3D chart smoothly

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add $state-driven 3D updates"
\`\`\`
`;export{e as default};
