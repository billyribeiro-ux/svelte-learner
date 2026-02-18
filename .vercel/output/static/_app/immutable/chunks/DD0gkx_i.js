const n=`---
title: Scrubbed Timeline
module: 22
order: 2
concepts:
  - scrub: true
  - Scroll-driven animation progress
---

## Key Concepts

- **scrub** — Animation progress tied to scroll position
- **OnboardingReveal** — Step-by-step reveal as user scrolls

## Step 1: OnboardingReveal Component

ScrollTrigger with scrub; timeline advances as user scrolls through sections.

## Expected Output

- Scrolling drives animation (e.g. elements reveal in sequence)

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add scrubbed timeline"
\`\`\`
`;export{n as default};
