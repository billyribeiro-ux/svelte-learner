const n=`---
title: $effect for GSAP and ScrollTrigger
module: 20
order: 1
concepts:
  - $effect teardown for third-party libs
  - gsap.context and ctx.revert()
  - ScrollTrigger.kill on unmount
---

## Key Concepts

- **gsap.context** — Groups animations so we can revert all at once
- **ctx.revert()** — Kills all ScrollTrigger instances; prevents orphans after route change

## Why Teardown

ScrollTrigger creates listeners. If we navigate away without cleaning up, those listeners stay and can cause errors or memory leaks. Returning a teardown from \`$effect\` runs on unmount.

## Step 1: AnimatedSection Component

Create component that uses \`$effect\` to register ScrollTrigger, returns \`() => ctx.revert()\`.

## Expected Output

- Scroll animations work; navigating away cleans up

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add $effect GSAP ScrollTrigger with teardown"
\`\`\`
`;export{n as default};
