const n=`---
title: Lighthouse Audit and Bundle Splitting
module: 28
order: 4
concepts:
  - Lazy load Scene3D
  - Code splitting
  - Target 90+ performance
---

## Key Concepts

- **Lazy load** — Dynamic import for Scene3D; reduces initial bundle
- **Lighthouse** — Audit; fix performance issues

## Step 1: Lazy Load and Audit

Use {#await import(...)} for Scene3D. Run Lighthouse; document fixes.

## Expected Output

- Lighthouse performance 90+

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add lazy load and bundle splitting"
\`\`\`
`;export{n as default};
