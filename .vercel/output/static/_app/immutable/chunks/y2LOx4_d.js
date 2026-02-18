const o=`---
title: Material and Color Swaps
module: 25
order: 3
concepts:
  - $props() for color
  - MeshStandardMaterial color
---

## Key Concepts

- **Color prop** — Parent passes selected color; child updates material
- **MeshStandardMaterial** — color property is reactive

## Step 1: Pass Color to ProductModel

ProductModel accepts \`color\` via $props(). Find mesh by name or traverse; set material.color.

## Expected Output

- Changing color in configurator updates 3D model

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add material color swaps"
\`\`\`
`;export{o as default};
