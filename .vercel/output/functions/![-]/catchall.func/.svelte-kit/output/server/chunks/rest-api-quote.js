const restApiQuote = '---\ntitle: REST API: Quote\nmodule: 24\norder: 4\nconcepts:\n  - POST /api/quote\n  - Validate config (trim, options)\n  - Return price breakdown\n---\n\n## Key Concepts\n\n- **Quote** — Client sends selected config; server validates and returns line items and total\n\n## Step 1: Quote Handler\n\nAccept JSON: `{ productId, variantId, optionIds }`. Validate against schema. Apply pricing rules. Return `{ lineItems, total }`.\n\n## Expected Output\n\n- POST /api/quote with valid config returns price\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m "Add quote API"\n```\n';
export {
  restApiQuote as default
};
