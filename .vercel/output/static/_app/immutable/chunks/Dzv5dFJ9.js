const n=`---
title: Subscriptions
module: 11
order: 4
concepts:
  - mode: 'subscription'
  - Stripe Customer Portal
  - stripe_customer_id, stripe_subscription_id
---

## Key Concepts

- **Recurring** — Checkout with subscription price
- **Customer Portal** — Stripe's hosted "Manage subscription" page
- **Store IDs** — customer_id and subscription_id for portal link

## Hands-On

Add subscription product/price. Create Checkout for subscription. Store customer and subscription IDs. Add "Manage subscription" button to dashboard.

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add subscription checkout and customer portal"
\`\`\`
`;export{n as default};
