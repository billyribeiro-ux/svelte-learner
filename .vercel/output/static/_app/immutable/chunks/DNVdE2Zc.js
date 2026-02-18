const n=`---
title: SvelteKit Data Loading
module: 24
order: 5
concepts:
  - +page.server.ts fetch from API
  - load function
  - PUBLIC_API_URL
---

## Key Concepts

- **load** — Runs on server; fetch from Rust API using env var
- **PUBLIC_API_URL** — Base URL for API (e.g. http://localhost:3000)

## Step 1: Load Products

In +page.server.ts, fetch /api/products. In products/[id], fetch product + options.

## Expected Output

- Product list and detail pages show data from API

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add SvelteKit data loading from API"
\`\`\`
`;export{n as default};
