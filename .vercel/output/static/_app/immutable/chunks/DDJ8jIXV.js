const n=`---
title: Subscription Status
module: 13
order: 3
concepts:
  - Load current subscription
  - Plan, status, period end
  - Customer Portal link
---

## Key Concepts

- **Display** — Plan name, active/canceled/past_due, next charge date
- **Manage** — Button opens Stripe Customer Portal
- **No subscription** — "Upgrade" CTA

## Hands-On

Create (dashboard)/dashboard/subscription. Load subscription. Show status. Add Customer Portal link.

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add subscription status page"
\`\`\`
`;export{n as default};
