const n=`---
title: Form Persistence
module: 27
order: 5
concepts:
  - localStorage for draft
  - Optional POST /api/configs
---

## Key Concepts

- **localStorage** — Save config as draft; restore on return
- **Backend** — Optional: save to DB for logged-in users

## Step 1: Persist Draft

On config change, save to localStorage. On load, restore if no URL params.

## Expected Output

- Leaving and returning restores draft

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add form persistence"
\`\`\`
`;export{n as default};
