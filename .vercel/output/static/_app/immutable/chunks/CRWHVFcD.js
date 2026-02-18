const n=`---
title: Sending from Server
module: 15
order: 3
concepts:
  - sendEmail() from webhook handler
  - Right moment: after purchase
  - Await or fire-and-forget
---

## Key Concepts

- **Server only** — API key never in client
- **Webhook** — Trigger email after Stripe confirms payment
- **Log failures** — Email can fail; log for retry

## Hands-On

In Stripe webhook, after creating purchase, call sendEmail() with purchase confirmation. Pass user email, indicator name, license key.

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Send purchase confirmation email from webhook"
\`\`\`
`;export{n as default};
