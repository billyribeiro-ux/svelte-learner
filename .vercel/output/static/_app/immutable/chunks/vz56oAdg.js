const n=`---
title: REST API: Quote
module: 24
order: 4
concepts:
  - POST /api/quote
  - Validate config (trim, options)
  - Return price breakdown
---

## Key Concepts

- **Quote** — Client sends selected config; server validates and returns line items and total

## Step 1: Quote Handler

Accept JSON: \`{ productId, variantId, optionIds }\`. Validate against schema. Apply pricing rules. Return \`{ lineItems, total }\`.

## Expected Output

- POST /api/quote with valid config returns price

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add quote API"
\`\`\`
`;export{n as default};
