const e=`---
title: Server-Side Queries
module: 8
order: 4
concepts:
  - +page.server.ts load functions
  - supabase.from().select()
  - Row Level Security basics
  - Error handling with error()
---

## Key Concepts

- **Load on server** — Only \`+page.server.ts\` has access to Supabase service client
- **Query modifiers** — \`.eq()\`, \`.single()\`, \`.order()\`
- **RLS** — Policies control access at DB level; service role bypasses for now

## Hands-On

Convert \`indicators/+page.ts\` to \`+page.server.ts\`; fetch from Supabase. Convert \`indicators/[slug]/+page.ts\` to server load; fetch single indicator by slug. Use \`error(404)\` when not found.

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Replace static data with Supabase queries"
\`\`\`
`;export{e as default};
