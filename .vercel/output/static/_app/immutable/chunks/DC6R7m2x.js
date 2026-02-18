const n=`---
title: Deployment
module: 23
order: 5
concepts:
  - Deploy Rust to Fly.io or Railway
  - Deploy SvelteKit to Vercel
  - Environment variables
---

## Key Concepts

- **Fly.io / Railway** — Run Rust binary; add Postgres
- **Vercel** — SvelteKit static/SSR; set API_URL for fetch

## Step 1: Deploy

Deploy API to Fly.io or Railway. Deploy frontend to Vercel. Configure DATABASE_URL, CORS_ORIGIN, VITE_API_URL.

## Expected Output

- Production URLs work end-to-end

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add deployment configuration"
\`\`\`
`;export{n as default};
