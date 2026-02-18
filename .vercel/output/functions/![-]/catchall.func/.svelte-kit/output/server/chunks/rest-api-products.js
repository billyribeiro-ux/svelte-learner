const restApiProducts = '---\ntitle: REST API: Products and Options\nmodule: 24\norder: 3\nconcepts:\n  - GET /api/products\n  - GET /api/products/:id/options\n  - Join variants and options\n---\n\n## Key Concepts\n\n- **Products list** — All products with basic info\n- **Product options** — Variants and options for a product; used by configurator\n\n## Step 1: Handlers\n\nImplement get_products and get_product_options. Return JSON.\n\n## Expected Output\n\n- GET /api/products returns list\n- GET /api/products/1/options returns variants and options\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m "Add products and options API"\n```\n';
export {
  restApiProducts as default
};
