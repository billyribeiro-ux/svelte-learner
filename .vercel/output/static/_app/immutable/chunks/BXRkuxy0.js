const t=`---
title: Migrating Indicator Data
module: 8
order: 5
concepts:
  - Data seeding
  - One-time migration from static files
  - Single source of truth
---

## Key Concepts

- **Seed script** — Insert existing indicator content into DB
- **Remove indicators.ts** — Database is now source of truth
- **Verify** — All indicator pages still work after migration

## Hands-On

Write a seed script or use Supabase SQL editor to insert indicators from \`indicators.ts\`. Remove or deprecate the static file. Verify routes.

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Migrate indicator data to database"
\`\`\`
`;export{t as default};
