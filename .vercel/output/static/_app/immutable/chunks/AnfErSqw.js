const n=`---
title: HDRI Environment
module: 25
order: 5
concepts:
  - Environment map
  - Reflections
  - HDR loader
---

## Key Concepts

- **HDRI** — High dynamic range image for realistic lighting and reflections
- **Environment** — Threlte or Three.js env map support

## Step 1: Add Environment

Load HDR and set as scene environment. Improves reflections on metal/glass.

## Expected Output

- Model has realistic reflections

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add HDRI environment"
\`\`\`
`;export{n as default};
