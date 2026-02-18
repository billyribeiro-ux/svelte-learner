const n=`---
title: Role-Based Access
module: 10
order: 3
concepts:
  - profiles.role or user_metadata.role
  - Admin layout (admin)/
  - First admin seeding
---

## Key Concepts

- **Role** — 'user' | 'admin' stored in profiles
- **Admin guard** — Check role === 'admin' in (admin)/+layout.server.ts
- **Bootstrap** — Manual DB update or ADMIN_EMAIL env var for first admin

## Hands-On

Add role to profiles. Create (admin)/admin with role check. Redirect non-admins. Document first admin setup.

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add role-based admin access"
\`\`\`
`;export{n as default};
