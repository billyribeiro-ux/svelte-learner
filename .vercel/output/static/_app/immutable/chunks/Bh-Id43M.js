const o=`---
title: Layout Group for Auth
module: 10
order: 2
concepts:
  - (dashboard) layout group
  - Shared auth check in +layout.server.ts
  - Parentheses = no URL segment
---

## Key Concepts

- **Layout groups** — (dashboard) groups routes without affecting URLs
- **Single check** — All dashboard child routes protected by one layout load
- **Structure** — (dashboard)/dashboard/+page.svelte, (dashboard)/dashboard/purchases/...

## Hands-On

Create (dashboard) layout group. Move auth check to +layout.server.ts. Add dashboard home.

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Use layout group for dashboard auth"
\`\`\`
`;export{o as default};
