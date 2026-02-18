const sveltekitDataLoading = '---\ntitle: SvelteKit Data Loading\nmodule: 24\norder: 5\nconcepts:\n  - +page.server.ts fetch from API\n  - load function\n  - PUBLIC_API_URL\n---\n\n## Key Concepts\n\n- **load** — Runs on server; fetch from Rust API using env var\n- **PUBLIC_API_URL** — Base URL for API (e.g. http://localhost:3000)\n\n## Step 1: Load Products\n\nIn +page.server.ts, fetch /api/products. In products/[id], fetch product + options.\n\n## Expected Output\n\n- Product list and detail pages show data from API\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m "Add SvelteKit data loading from API"\n```\n';
export {
  sveltekitDataLoading as default
};
