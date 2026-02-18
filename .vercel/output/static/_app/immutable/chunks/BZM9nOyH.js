const e=`---
title: Protecting API Routes
module: 10
order: 4
concepts:
  - getUser() in +server.ts
  - Return 401 when unauthorized
  - Never trust the client
---

## Key Concepts

- **API routes** — Receive event with cookies; same getUser() pattern
- **401 Unauthorized** — When no valid session
- **Example** — GET /api/download/[id] must verify purchase

## Hands-On

Create protected API route (e.g., GET /api/me). Verify 401 when not logged in.

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Protect API routes with auth check"
\`\`\`
`;export{e as default};
