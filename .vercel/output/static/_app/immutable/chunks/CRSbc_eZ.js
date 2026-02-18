const n=`---
title: Model LOD and Frustum Culling
module: 28
order: 1
concepts:
  - LOD levels
  - Frustum culling (Three.js default)
---

## Key Concepts

- **LOD** — Multiple detail levels; swap by distance
- **Frustum culling** — Don't render off-screen (automatic)

## Step 1: LOD in ProductModel

Add LOD levels or distance-based model swap.

## Expected Output

- Better performance

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add model LOD"
\`\`\`
`;export{n as default};
