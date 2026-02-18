const e=`---
title: Docker and Deployment
module: 29
order: 5
concepts:
  - Dockerfile for API
  - docker-compose
  - Deploy API and SvelteKit
---

## Key Concepts

- **Dockerfile** — Build Rust API
- **docker-compose** — postgres, api, optionally frontend
- **Deploy** — Fly.io/Railway for API; Vercel for SvelteKit

## Step 1: Docker and Deploy

Create Dockerfile, docker-compose. Deploy both services.

## Expected Output

- Production deployment works

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add Docker and deployment"
\`\`\`
`;export{e as default};
