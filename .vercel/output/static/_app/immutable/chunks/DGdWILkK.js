const e=`---
title: Volume Surface
module: 21
order: 3
concepts:
  - PlaneGeometry with vertex displacement
  - Volume as height
  - Shader or position attribute
---

## Key Concepts

- **PlaneGeometry** — Grid of vertices; we displace Y by volume
- **Position attribute** — Modify \`position.array\` to raise vertices

## Step 1: VolumeSurface Component

Create plane; for each vertex, set Y based on volume at that index. Add below candlesticks in Chart3D.

## Expected Output

- Volume renders as 3D surface under chart

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add volume surface"
\`\`\`
`;export{e as default};
