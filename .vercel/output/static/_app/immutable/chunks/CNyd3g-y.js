const n=`---
title: Query, Form, Command
module: 17
order: 3
concepts:
  - Query: reads, deduplicated
  - Form: form submission
  - Command: mutations outside forms
---

## Key Concepts

- **Query** — Optimized for fetches; dedup, batch
- **Form** — Progressive enhancement with forms
- **Command** — Ad-hoc actions (delete, toggle)
- **When** — Query for reads, Form for forms, Command for rest

## Hands-On

Create getUserPurchases as query. Create copyLicenseKey or similar as command. Use in dashboard.

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add query and command remote functions"
\`\`\`
`;export{n as default};
