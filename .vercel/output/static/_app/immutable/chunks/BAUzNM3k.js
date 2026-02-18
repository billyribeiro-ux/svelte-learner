const e=`---
title: Stripe Setup
module: 11
order: 1
concepts:
  - API keys, Products, Prices
  - STRIPE_SECRET_KEY, WEBHOOK_SECRET
  - $lib/server/stripe.ts
---

## Key Concepts

- **Products** — What you sell
- **Prices** — One-time or recurring; link to Products
- **Webhooks** — Stripe notifies us when payment succeeds (reliable)

## Hands-On

Create Stripe account. Add products and prices. Install stripe package. Add env vars. Create $lib/server/stripe.ts.

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add Stripe and product setup"
\`\`\`
`;export{e as default};
