const productSchema = '---\ntitle: Product Schema\nmodule: 24\norder: 2\nconcepts:\n  - products, variants, options tables\n  - pricing_rules\n  - SQL migrations\n---\n\n## Key Concepts\n\n- **products** — Base product (e.g. car model)\n- **variants** — Trim levels; each has options\n- **pricing_rules** — Base + option prices\n\n## Step 1: Migration\n\nCreate `001_products.sql` with products, variants, options, pricing_rules tables.\n\n## Expected Output\n\n- `sqlx migrate run` applies schema\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m "Add product schema"\n```\n';
export {
  productSchema as default
};
