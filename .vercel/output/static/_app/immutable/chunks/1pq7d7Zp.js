const e=`---
title: Success and Cancel URLs
module: 11
order: 3
concepts:
  - /checkout/success with ?session_id
  - stripe.checkout.sessions.retrieve()
  - Create purchase record (or rely on webhook)
  - Idempotency
---

## Key Concepts

- **Success page** — Fetch session, verify paid, optionally create purchase
- **Webhook** — More reliable; user might close browser before success page
- **Idempotency** — Upsert so refresh doesn't duplicate

## Hands-On

Create /checkout/success. Read session_id. Retrieve session. If paid, create purchase (upsert). Handle cancel URL.

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Handle Stripe checkout success and cancel"
\`\`\`
`;export{e as default};
