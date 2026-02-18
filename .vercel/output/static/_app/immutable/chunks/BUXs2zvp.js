const n=`---
title: Auth UI in Header
module: 9
order: 4
concepts:
  - Conditional render: Sign In vs user email + Sign Out
  - Logout form action
  - Progressive enhancement
---

## Key Concepts

- **Conditional UI** — If user: show email + Sign Out; else: Sign In / Sign Up links
- **Logout** — Form with post action calling supabase.auth.signOut()
- **Redirect** — To home after logout

## Hands-On

Update Header. Show auth state. Implement logout action.

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add auth state to header"
\`\`\`
`;export{n as default};
