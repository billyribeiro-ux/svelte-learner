const e=`---
title: Docker Compose
module: 23
order: 4
concepts:
  - Dockerfile for Rust
  - docker-compose: postgres, api, frontend
---

## Key Concepts

- **Dockerfile** — Multi-stage: build Rust binary; minimal runtime image
- **docker-compose** — Orchestrate postgres, API, and optionally SvelteKit

## Step 1: Dockerfile and compose

Create Dockerfile for trading-room-api. docker-compose.yml with postgres and api services.

## Expected Output

- \`docker-compose up\` runs full stack locally

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add Docker Compose"
\`\`\`
`;export{e as default};
