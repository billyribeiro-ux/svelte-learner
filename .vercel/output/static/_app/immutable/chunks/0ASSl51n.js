const e=`---
title: Threlte Scene Setup
module: 21
order: 1
concepts:
  - Canvas, Scene, PerspectiveCamera
  - OrbitControls
  - @threlte/core and @threlte/extras
---

## Key Concepts

- **Threlte** — Svelte components for Three.js; declarative 3D
- **Canvas** — Root; creates WebGL context and render loop

## Step 1: Install and Create Chart3D

\`\`\`bash
pnpm add @threlte/core @threlte/extras
\`\`\`

Create \`Chart3D.svelte\` with Canvas, Scene, PerspectiveCamera, OrbitControls.

## Expected Output

- 3D viewport with orbit controls (drag to rotate)

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add Threlte 3D scene setup"
\`\`\`
`;export{e as default};
