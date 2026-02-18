const n=`---
title: Product Schema
module: 24
order: 2
concepts:
  - products, variants, options tables
  - pricing_rules
  - SQL migrations
---

## Key Concepts

- **products** — Base product (e.g. car model)
- **variants** — Trim levels; each has options
- **pricing_rules** — Base + option prices

## Step 1: Migration

Create \`001_products.sql\` with products, variants, options, pricing_rules tables.

## Expected Output

- \`sqlx migrate run\` applies schema

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add product schema"
\`\`\`
`;export{n as default};
