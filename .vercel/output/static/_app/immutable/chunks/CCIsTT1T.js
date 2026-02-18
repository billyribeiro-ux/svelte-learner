const n=`---
title: Migrations
module: 8
order: 3
concepts:
  - Version-controlled schema changes
  - supabase/migrations/
  - Idempotent scripts
---

## Key Concepts

- **Migrations** — Forward-only schema evolution
- **Idempotent** — \`CREATE TABLE IF NOT EXISTS\` can run multiple times safely
- **Order matters** — Create tables before adding foreign keys

## Hands-On

Create migration files for all tables: indicators, profiles, purchases, subscriptions, license_keys. Include trigger to auto-create profile on signup.

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add database migrations"
\`\`\`
`;export{n as default};
