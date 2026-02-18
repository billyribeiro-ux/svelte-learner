const e=`---
title: Redirect to Login
module: 10
order: 1
concepts:
  - redirect(302, '/login')
  - ?redirectTo for preserving destination
  - Server-side enforcement
---

## Key Concepts

- **Server enforcement** — Never rely on client-only hiding
- **redirect()** — From @sveltejs/kit; throw in load when !user
- **redirectTo** — After login, send user to intended page

## Hands-On

Create dashboard \`+page.server.ts\`. In load, check user. If null, redirect to login with redirectTo. Update login action to use redirectTo.

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Protect dashboard route"
\`\`\`
`;export{e as default};
