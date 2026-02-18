const e=`---
title: LOD and Texture Streaming
module: 25
order: 4
concepts:
  - Level of Detail
  - Distance-based model swap
  - Lazy texture load
---

## Key Concepts

- **LOD** — Show low-poly when far, high-poly when close
- **Lazy textures** — Load on demand

## Step 1: Add LOD

Use Threlte LOD or manual distance check. Swap models based on camera distance.

## Expected Output

- Better performance when zoomed out

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add LOD and texture streaming"
\`\`\`
`;export{e as default};
