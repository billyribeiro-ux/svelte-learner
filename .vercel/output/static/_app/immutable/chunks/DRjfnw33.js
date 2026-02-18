const n=`---
title: Quote Endpoint Validation
module: 29
order: 1
concepts:
  - Validate config against product schema
  - Return 400 if invalid
---

## Key Concepts

- **Validation** — Check variantId, optionIds exist and belong to product
- **400 Bad Request** — Invalid config returns error JSON

## Step 1: Validate in Handler

Before pricing, validate config. Return 400 with message if invalid.

## Expected Output

- Invalid requests rejected

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add quote validation"
\`\`\`
`;export{n as default};
