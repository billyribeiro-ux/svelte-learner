const e=`---
title: 3D Candlestick Geometry
module: 21
order: 2
concepts:
  - BufferGeometry for OHLC bars
  - $props() for data
  - BoxGeometry or custom geometry
---

## Key Concepts

- **BufferGeometry** — Efficient mesh geometry; we build bars from OHLC data
- **$props()** — Parent passes ohlcv array; child renders bars

## Step 1: Candlestick3D Component

Create component with \`$props() { ohlcv }\`. For each candle, create a mesh (box) with position and scale from open/high/low/close.

## Expected Output

- 3D candlestick chart renders

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add 3D candlestick geometry"
\`\`\`
`;export{e as default};
