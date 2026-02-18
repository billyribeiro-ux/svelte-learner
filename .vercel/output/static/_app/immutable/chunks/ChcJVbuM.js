const n=`---
title: Subscriber Management
module: 14
order: 3
concepts:
  - List active subscriptions
  - Join with profiles for email
  - Filter: active, canceled, past_due
---

## Key Concepts

- **Read-only** — View who's subscribed; cancel via Stripe
- **Columns** — Email, plan, status, period end
- **Filter** — Tabs or dropdown for status

## Hands-On

Create (admin)/admin/subscribers. Load subscriptions with user email. Display table with filters.

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add admin subscriber list"
\`\`\`
`;export{n as default};
