const e=`---
title: Schema Design
module: 8
order: 2
concepts:
  - Relational tables
  - Primary keys, foreign keys
  - indicators, profiles, purchases, subscriptions, license_keys
---

## Key Concepts

- **Tables** — indicators, profiles, purchases, subscriptions, license_keys
- **Foreign keys** — Referential integrity (purchase references user and indicator)
- **profiles** — Extends Supabase auth.users; id, email, full_name, role

## Schema Overview

| Table | Purpose |
|-------|---------|
| indicators | Product catalog (slug, name, price_stripe_id, etc.) |
| profiles | User metadata (extends auth; role for admin) |
| purchases | One-time purchases (user_id, indicator_id, stripe_session_id) |
| subscriptions | Recurring (user_id, stripe_subscription_id, status) |
| license_keys | Generated keys per user per indicator |

## Hands-On

Document the schema in \`docs/schema.md\` or as SQL comments. Create tables via Supabase SQL editor in the Dashboard.

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Document database schema"
\`\`\`
`;export{e as default};
