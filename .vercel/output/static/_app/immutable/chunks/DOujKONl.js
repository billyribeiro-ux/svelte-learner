const n=`---
title: Custom Transition CSS
module: 16
order: 2
concepts:
  - ::view-transition-old(root)
  - ::view-transition-new(root)
  - Keyframes, custom animations
---

## Key Concepts

- **Pseudo-elements** — Browser creates old/new snapshots
- **Style** — Fade, slide, scale with @keyframes
- **Duration** — e.g. 300ms

## Hands-On

Add global CSS for view-transition pseudo-elements. Custom keyframes. Try slide or fade.

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Customize view transition animations"
\`\`\`
`;export{n as default};
