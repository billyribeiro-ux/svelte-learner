const e=`---
title: prefers-reduced-motion
module: 22
order: 3
concepts:
  - matchMedia('(prefers-reduced-motion: reduce)')
  - Skip or simplify animations
---

## Key Concepts

- **Accessibility** — Users can set OS preference for reduced motion
- **Check before animating** — If true, skip GSAP or use instant transitions

## Step 1: motion.ts

Create \`prefersReducedMotion()\` helper. Use in AnimatedSection and Chart3D: if true, don't run GSAP.

## Expected Output

- With reduced motion on, animations are skipped or instant

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add prefers-reduced-motion support"
\`\`\`
`;export{e as default};
