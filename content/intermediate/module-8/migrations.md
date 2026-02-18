---
title: Migrations
module: 8
order: 3
concepts:
  - Version-controlled schema changes
  - supabase/migrations/
  - Idempotent scripts
---

## Overview

Create Supabase migration files to define the schema. Migrations are version-controlled, forward-only, and run in order. Use `CREATE TABLE IF NOT EXISTS` for idempotency. Include a trigger to auto-create a profile row when a user signs up.

## Step 1: Install Supabase CLI

```bash
pnpm add -D supabase
```

Or install globally:

```bash
npm install -g supabase
```

## Step 2: Link Project (Optional)

If you want to run migrations via CLI:

```bash
supabase link --project-ref YOUR_PROJECT_REF
```

Get `YOUR_PROJECT_REF` from the Supabase Dashboard URL: `https://supabase.com/dashboard/project/xxx` → `xxx` is the ref.

Or skip linking and run SQL manually in the Dashboard for now.

## Step 3: Create Migration Directory

```bash
mkdir -p supabase/migrations
```

## Step 4: Create Migration File

Create `supabase/migrations/20240118120000_create_initial_schema.sql` with this **entire** contents:

```sql
-- Indicators: product catalog
CREATE TABLE IF NOT EXISTS public.indicators (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  name text NOT NULL,
  tagline text NOT NULL,
  description text NOT NULL,
  price integer NOT NULL,
  price_stripe_id text,
  category text NOT NULL,
  features text[] NOT NULL DEFAULT '{}',
  created_at timestamptz DEFAULT now()
);

-- Profiles: extends auth.users
CREATE TABLE IF NOT EXISTS public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text NOT NULL,
  full_name text,
  role text DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Purchases: one-time purchases
CREATE TABLE IF NOT EXISTS public.purchases (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  indicator_id uuid NOT NULL REFERENCES public.indicators(id) ON DELETE CASCADE,
  stripe_session_id text NOT NULL UNIQUE,
  created_at timestamptz DEFAULT now()
);

-- Subscriptions: recurring
CREATE TABLE IF NOT EXISTS public.subscriptions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  stripe_subscription_id text NOT NULL UNIQUE,
  status text NOT NULL,
  current_period_end timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- License keys: per user per indicator
CREATE TABLE IF NOT EXISTS public.license_keys (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  indicator_id uuid NOT NULL REFERENCES public.indicators(id) ON DELETE CASCADE,
  license_key text NOT NULL UNIQUE,
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, indicator_id)
);

-- Trigger: auto-create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (
    NEW.id,
    NEW.email,
    NEW.raw_user_meta_data->>'full_name'
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

-- Enable RLS on all tables (policies added in later lessons)
ALTER TABLE public.indicators ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.purchases ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.license_keys ENABLE ROW LEVEL SECURITY;

-- Basic policy: indicators are readable by everyone
CREATE POLICY "Indicators are publicly readable"
  ON public.indicators FOR SELECT
  USING (true);
```

### What Each Part Does

- `public.` — Explicit schema; Supabase uses `public` by default
- `CREATE TABLE IF NOT EXISTS` — Idempotent; safe to run multiple times
- `handle_new_user` — Trigger function; runs after `auth.users` insert (signup)
- `ON CONFLICT (id) DO NOTHING` — If profile exists, skip (handles edge cases)
- `SECURITY DEFINER` — Function runs with definer's privileges; can insert into profiles
- `ENABLE ROW LEVEL SECURITY` — RLS on by default; add policies to grant access
- `USING (true)` — Allow all SELECTs on indicators (public catalog)

## Step 5: Run Migration

**Option A: Supabase Dashboard**

1. Open Supabase Dashboard → **SQL Editor**
2. Paste the entire migration SQL
3. Run it

**Option B: Supabase CLI** (if linked)

```bash
supabase db push
```

## Expected Output

- All tables exist in Database → Tables
- Trigger `on_auth_user_created` exists (Database → Triggers)
- No errors when running the SQL

## Hands-On Checklist

1. [ ] Create `supabase/migrations/` directory
2. [ ] Create migration file with full SQL
3. [ ] Run migration via Dashboard or CLI
4. [ ] Verify tables and trigger

## Git Checkpoint

```bash
git add supabase/migrations
git commit -m "Add database migrations for indicators, profiles, purchases, subscriptions, license_keys"
```

---

**Next up:** Server-Side Queries—fetch indicators from Supabase in load functions.
