const e=`---
title: prefers-reduced-motion
module: 16
order: 4
concepts:
  - @media (prefers-reduced-motion: reduce)
  - Disable or simplify animations
  - Accessibility
---

## Key Concepts

- **User preference** — OS setting for reduced motion
- **Vestibular** — Some users get motion sickness
- **Respect** — animation: none or very short duration when reduce

## Hands-On

Wrap transition CSS in no-preference media query. For reduce, set animation: none or 0.01s. Test in OS settings.

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Respect prefers-reduced-motion"
\`\`\`
`;export{e as default};
