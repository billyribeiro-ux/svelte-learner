const r=`---
title: CORS and Error Handling
module: 18
order: 5
concepts:
  - Tower CORS layer
  - Custom ApiError type
  - IntoResponse for errors
---

## Key Concepts

- **CORS** — Cross-Origin Resource Sharing; browser blocks requests from other origins unless server allows
- **ApiError** — Custom error enum; implement \`IntoResponse\` so Axum returns proper status codes

## Why CORS

SvelteKit runs on a different origin (e.g. localhost:5173) than the Rust API (localhost:3000). Without CORS headers, the browser blocks fetch requests.

## Step 1: Add tower-http CORS

\`\`\`bash
cargo add tower-http --features cors
\`\`\`

Add \`TraceLayer\` and \`CorsLayer\` to the router. Configure allowed origins (e.g. \`http://localhost:5173\`).

## Step 2: Create error.rs

Create \`src/error.rs\` with \`ApiError\` enum: \`NotFound\`, \`BadRequest\`, \`Internal\`. Implement \`From\` for \`sqlx::Error\` and \`IntoResponse\` to return JSON and status codes.

## Expected Output

- SvelteKit can fetch from the API without CORS errors
- Invalid requests return 400/404 with JSON bodies

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add CORS and error handling"
\`\`\`
`;export{r as default};
