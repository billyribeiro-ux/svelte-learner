const n=`---
title: GSAP Camera Fly-Through
module: 21
order: 5
concepts:
  - GSAP.to for camera position
  - $effect on symbol change
  - Animate camera to new viewpoint
---

## Key Concepts

- **GSAP.to(camera.position, {...})** — Animate camera to new position
- **$effect** — When \`symbol\` changes, run timeline; teardown kills animation if component unmounts mid-animation

## Step 1: Camera Animation

In Chart3D, \`$effect\` that watches \`symbol\`. When it changes, GSAP animates camera to a new angle (e.g. slight orbit). Return teardown to kill timeline.

## Expected Output

- Switching symbol triggers camera fly-through

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add GSAP camera fly-through"
\`\`\`
`;export{n as default};
