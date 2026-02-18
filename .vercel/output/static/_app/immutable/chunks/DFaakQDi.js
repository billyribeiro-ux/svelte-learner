const n=`---
title: view-transition-name for Shared Elements
module: 16
order: 3
concepts:
  - view-transition-name on matching elements
  - Hero image morph from list to detail
  - One name per page
---

## Key Concepts

- **Shared element** — Same name on list card and detail hero
- **Morph** — Browser animates position/size between pages
- **Premium UX** — Fluid navigation feeling

## Hands-On

Add view-transition-name: indicator-{slug} on list card and detail hero. Navigate and see morph (supported browsers).

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add shared element transition for indicator images"
\`\`\`
`;export{n as default};
