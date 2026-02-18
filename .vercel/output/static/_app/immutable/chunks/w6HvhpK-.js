const e=`---
title: Sales Overview
module: 14
order: 2
concepts:
  - Aggregate: count, revenue
  - Recent purchases table
  - Optional charts
---

## Key Concepts

- **Aggregates** — Total purchases, total revenue
- **Source** — DB or Stripe API
- **Recent** — Table of latest purchases with user, indicator, date, amount

## Hands-On

Create (admin)/admin/sales. Load recent purchases. Display table. Add aggregate stats.

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add admin sales overview"
\`\`\`
`;export{e as default};
