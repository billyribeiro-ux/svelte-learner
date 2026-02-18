const n=`---
title: Performance: will-change and contain
module: 22
order: 4
concepts:
  - will-change: transform
  - contain: layout paint
  - Lighthouse audit
---

## Key Concepts

- **will-change** — Hints to browser for optimization (use sparingly)
- **contain** — Isolates layout/paint for animations

## Step 1: Add CSS

Add \`contain\` and \`will-change\` to animated sections. Run Lighthouse; target 90+ performance.

## Expected Output

- Better animation performance; Lighthouse score improved

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add performance CSS for animations"
\`\`\`
`;export{n as default};
