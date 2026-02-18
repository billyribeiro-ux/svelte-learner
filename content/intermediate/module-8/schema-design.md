---
title: Schema Design
module: 8
order: 2
concepts:
  - Relational tables
  - Primary keys, foreign keys
  - indicators, profiles, purchases, subscriptions, license_keys
---

## Overview

Design and document the database schema for the Trading Indicators SaaS. Tables: `indicators` (product catalog), `profiles` (user metadata extending auth), `purchases` (one-time), `subscriptions` (recurring), `license_keys` (generated keys). You'll create these tables via SQL in the next lesson.

## Schema Overview

| Table | Purpose |
|-------|---------|
| `indicators` | Product catalog: slug, name, price, stripe_id, features, etc. |
| `profiles` | User metadata; extends `auth.users`; includes role (user/admin) |
| `purchases` | One-time purchases; links user + indicator + Stripe session |
| `subscriptions` | Recurring subscriptions; stripe_subscription_id, status |
| `license_keys` | Generated keys per user per indicator for product delivery |

## Entity Relationships

```
auth.users (Supabase built-in)
    │
    └── profiles (id = auth.users.id)
            │
            ├── purchases (user_id → profiles.id, indicator_id → indicators.id)
            ├── subscriptions (user_id → profiles.id)
            └── license_keys (user_id → profiles.id, indicator_id → indicators.id)

indicators
    ├── purchases (indicator_id)
    └── license_keys (indicator_id)
```

## Step 1: Document the Schema

Create `docs/schema.md` (or `supabase/schema.md`) with this **entire** contents:

```markdown
# Trading Indicators — Database Schema

## indicators
Product catalog. One row per indicator.

| Column | Type | Constraints |
|--------|------|-------------|
| id | uuid | PRIMARY KEY DEFAULT gen_random_uuid() |
| slug | text | NOT NULL UNIQUE |
| name | text | NOT NULL |
| tagline | text | NOT NULL |
| description | text | NOT NULL |
| price | integer | NOT NULL (cents) |
| price_stripe_id | text | (Stripe Price ID) |
| category | text | NOT NULL |
| features | text[] | NOT NULL |
| created_at | timestamptz | DEFAULT now() |

## profiles
Extends auth.users. One row per user. Auto-created by trigger on signup.

| Column | Type | Constraints |
|--------|------|-------------|
| id | uuid | PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE |
| email | text | NOT NULL |
| full_name | text | |
| role | text | DEFAULT 'user' CHECK (role IN ('user', 'admin')) |
| created_at | timestamptz | DEFAULT now() |
| updated_at | timestamptz | DEFAULT now() |

## purchases
One-time purchases. One row per completed Stripe checkout.

| Column | Type | Constraints |
|--------|------|-------------|
| id | uuid | PRIMARY KEY DEFAULT gen_random_uuid() |
| user_id | uuid | NOT NULL REFERENCES profiles(id) ON DELETE CASCADE |
| indicator_id | uuid | NOT NULL REFERENCES indicators(id) ON DELETE CASCADE |
| stripe_session_id | text | NOT NULL UNIQUE |
| created_at | timestamptz | DEFAULT now() |

## subscriptions
Recurring subscriptions.

| Column | Type | Constraints |
|--------|------|-------------|
| id | uuid | PRIMARY KEY DEFAULT gen_random_uuid() |
| user_id | uuid | NOT NULL REFERENCES profiles(id) ON DELETE CASCADE |
| stripe_subscription_id | text | NOT NULL UNIQUE |
| status | text | NOT NULL |
| current_period_end | timestamptz | |
| created_at | timestamptz | DEFAULT now() |
| updated_at | timestamptz | DEFAULT now() |

## license_keys
Generated license keys per user per indicator.

| Column | Type | Constraints |
|--------|------|-------------|
| id | uuid | PRIMARY KEY DEFAULT gen_random_uuid() |
| user_id | uuid | NOT NULL REFERENCES profiles(id) ON DELETE CASCADE |
| indicator_id | uuid | NOT NULL REFERENCES indicators(id) ON DELETE CASCADE |
| license_key | text | NOT NULL UNIQUE |
| created_at | timestamptz | DEFAULT now() |
| UNIQUE(user_id, indicator_id) | | One key per user per indicator |
```

### What Each Part Does

- `uuid` — Globally unique IDs; Supabase/auth use them
- `REFERENCES ... ON DELETE CASCADE` — When parent is deleted, children are deleted
- `text[]` — PostgreSQL array for features list
- `gen_random_uuid()` — Native PostgreSQL function for UUIDs

## Step 2: Create Tables in Supabase Dashboard (Preview)

Before writing migrations, you can create tables manually to validate the design:

1. Supabase Dashboard → **SQL Editor**
2. Run the SQL from the next lesson (Migrations) to create tables

Or skip to the Migrations lesson and create migration files—those will be the source of truth.

## Hands-On Checklist

1. [ ] Create `docs/schema.md` with full table definitions
2. [ ] Review relationships: profiles ← purchases, subscriptions, license_keys; indicators ← purchases, license_keys
3. [ ] Ensure `profiles.id` references `auth.users(id)` for Supabase auth integration

## Git Checkpoint

```bash
mkdir -p docs
git add docs/schema.md
git commit -m "Document database schema"
```

---

**Next up:** Migrations—create migration files and run them.
