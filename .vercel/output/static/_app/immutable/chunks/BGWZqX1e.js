const n=`---
title: Admin Layout and Guard
module: 14
order: 1
concepts:
  - (admin) layout group
  - Role check in +layout.server.ts
  - Admin sidebar, breadcrumb
---

## Key Concepts

- **Admin guard** — role === 'admin' required
- **Layout** — Different sidebar: Sales, Subscribers, Indicators
- **Nav link** — Admin link in Header (only for admins)

## Hands-On

Create (admin)/admin layout and server load. Role check. Admin sidebar. Add admin link to Header (conditional).

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add admin layout and guard"
\`\`\`
`;export{n as default};
