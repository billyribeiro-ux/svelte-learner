const t=`---
title: tick() for Chart Interpolation
module: 20
order: 5
concepts:
  - tick() from svelte
  - Run before paint
  - Smooth price interpolation
---

## Key Concepts

- **tick()** — Returns a promise that resolves after Svelte has applied pending state changes
- **Before paint** — Use \`tick()\` to update interpolated value before the browser paints

## Step 1: PriceChart Component

When \`targetPrice\` changes, use \`tick()\` then update \`currentPrice\` toward target. This runs before paint, so the chart animates smoothly.

## Expected Output

- Price updates interpolate smoothly instead of jumping

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add tick() for chart interpolation"
\`\`\`
`;export{t as default};
