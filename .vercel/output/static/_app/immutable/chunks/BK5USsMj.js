const n=`---
title: Dashboard — My Purchases
module: 12
order: 3
concepts:
  - Load purchases for current user
  - Join with indicators for name
  - Download button, receipt link
---

## Key Concepts

- **Purchases list** — User's order history
- **Join** — purchases + indicators for display
- **Actions** — Download (gated route), Receipt (Stripe)

## Hands-On

Create (dashboard)/dashboard/purchases. Load user's purchases. Display list with download buttons.

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add purchases list to dashboard"
\`\`\`
`;export{n as default};
