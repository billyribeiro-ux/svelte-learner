const n=`---
title: REST API: Products and Options
module: 24
order: 3
concepts:
  - GET /api/products
  - GET /api/products/:id/options
  - Join variants and options
---

## Key Concepts

- **Products list** — All products with basic info
- **Product options** — Variants and options for a product; used by configurator

## Step 1: Handlers

Implement get_products and get_product_options. Return JSON.

## Expected Output

- GET /api/products returns list
- GET /api/products/1/options returns variants and options

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add products and options API"
\`\`\`
`;export{n as default};
