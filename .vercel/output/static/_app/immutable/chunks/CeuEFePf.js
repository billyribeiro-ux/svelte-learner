const n=`---
title: Pricing Rules Engine
module: 29
order: 2
concepts:
  - pricing.rs
  - Apply rules from DB
  - Return line items
---

## Key Concepts

- **Pricing as data** — Rules in DB; engine applies them
- **Line items** — Base + each option; sum = total

## Step 1: pricing.rs

Module that fetches rules, applies to config, returns line items and total.

## Expected Output

- Quote returns correct price breakdown

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add pricing rules engine"
\`\`\`
`;export{n as default};
