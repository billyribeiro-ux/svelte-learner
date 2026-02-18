const n=`---
title: Profile Editing
module: 13
order: 4
concepts:
  - Form: full_name, optional email
  - Form action updates profiles table
  - Password change (optional)
---

## Key Concepts

- **Update** — supabase.from('profiles').update().eq('id', user.id)
- **Email change** — May require re-verification
- **Password** — Separate form, updateUser({ password })

## Hands-On

Create (dashboard)/dashboard/profile. Form for name. Form action updates profile. Optionally add password change.

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add profile editing"
\`\`\`
`;export{n as default};
