const n=`---
title: $state-Driven Model Updates
module: 25
order: 6
concepts:
  - Switch model when variant changes
  - $effect for load and cleanup
---

## Key Concepts

- **Variant switch** — Different trim loads different GLB
- **$effect** — When variantId changes, load new model; return teardown to dispose old

## Step 1: Reactive Model Loading

ProductModel watches variantId. When it changes, load new GLB; dispose previous in teardown.

## Expected Output

- Changing trim loads and displays new model

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add $state-driven model updates"
\`\`\`
`;export{n as default};
