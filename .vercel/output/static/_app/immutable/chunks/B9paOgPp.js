const n=`---
title: Reduced-Motion Fallbacks
module: 28
order: 2
concepts:
  - prefersReducedMotion()
  - Skip or simplify GSAP
---

## Key Concepts

- **matchMedia** — Check (prefers-reduced-motion: reduce)
- **Skip** — Don't run camera/object animations; use instant jump

## Step 1: motion.ts

Create prefersReducedMotion(). Wrap GSAP in check.

## Expected Output

- Reduced motion disables animations

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add reduced-motion fallbacks"
\`\`\`
`;export{n as default};
