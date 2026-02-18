const n=`---
title: View Transitions API
module: 16
order: 1
concepts:
  - onNavigate from $app/navigation
  - document.startViewTransition()
  - Crossfade, fallback for unsupported browsers
---

## Key Concepts

- **View Transitions** — Browser captures old page, navigates, captures new, animates between
- **onNavigate** — Hook to wrap navigation with transition
- **Fallback** — If !startViewTransition, instant navigation (Safari, Firefox)

## Hands-On

Add to root +layout.svelte: onNavigate with startViewTransition. Test crossfade between pages.

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add view transitions"
\`\`\`
`;export{n as default};
