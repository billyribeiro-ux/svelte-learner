const n=`---
title: GLTF Loading
module: 25
order: 2
concepts:
  - useLoader from @threlte/gltf
  - GLB/GLTF format
---

## Key Concepts

- **@threlte/gltf** — Load GLB files; returns scene
- **ProductModel** — Wraps loader; displays model in scene

## Step 1: ProductModel Component

Use useLoader to load static/models/product.glb. Add to Scene3D.

## Expected Output

- 3D model renders in scene

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add GLTF loading"
\`\`\`
`;export{n as default};
