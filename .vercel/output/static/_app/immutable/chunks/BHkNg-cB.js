const e=`---
title: Checkout Session (One-Time)
module: 11
order: 2
concepts:
  - stripe.checkout.sessions.create()
  - mode: 'payment', line_items
  - metadata for webhook
  - Redirect to session.url
---

## Key Concepts

- **Checkout** — Stripe's hosted payment page; we never touch card data
- **metadata** — Pass userId, indicatorId for webhook to create purchase
- **success_url, cancel_url** — Where to send user after payment

## Hands-On

Add "Buy Now" on indicator detail. Form action creates Checkout Session. Redirect to session.url.

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add Stripe Checkout for one-time purchase"
\`\`\`
`;export{e as default};
