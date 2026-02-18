const n=`---
title: Health Check and Config
module: 18
order: 6
concepts:
  - Health endpoint
  - Database ping
  - Config from env
---

## Key Concepts

- **Health check** — \`/health\` returns 200 if server and DB are okay; used by load balancers and Kubernetes
- **Config** — Read \`PORT\`, \`DATABASE_URL\`, \`CORS_ORIGIN\` from env at startup

## Step 1: Health Handler

Add \`GET /health\` that pings the database (e.g. \`SELECT 1\`). Return \`{"status":"ok"}\` or 503 if DB is down.

## Step 2: Config Struct

Create a \`Config\` struct with fields from env. Use \`std::env::var\` or \`dotenvy\`. Validate required vars at startup.

## Expected Output

- \`GET /health\` returns 200 and \`{"status":"ok"}\` when DB is up
- Server binds to port from env (default 3000)

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add health check and config"
\`\`\`
`;export{n as default};
