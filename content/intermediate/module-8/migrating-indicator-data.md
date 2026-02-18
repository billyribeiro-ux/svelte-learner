---
title: Migrating Indicator Data
module: 8
order: 5
concepts:
  - Data seeding
  - One-time migration from static files
  - Single source of truth
---

## Overview

Seed the `indicators` table with data from your existing `src/lib/data/indicators.ts`. After seeding, the database is the single source of truth. You can deprecate or remove the static file for indicator list and detail routes (they now use Supabase).

## Step 1: Create Seed Script

Create `scripts/seed-indicators.ts` with this **entire** contents:

```typescript
import { createClient } from '@supabase/supabase-js';
import { config } from 'dotenv';
import { indicators } from '../src/lib/data/indicators';

config();

const url = process.env.PUBLIC_SUPABASE_URL!;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY!;

if (!url || !key) {
  console.error('Missing PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY');
  process.exit(1);
}

const supabase = createClient(url, key);

async function seed() {
  for (const ind of indicators) {
    const { error } = await supabase.from('indicators').upsert(
      {
        slug: ind.slug,
        name: ind.name,
        tagline: ind.tagline,
        description: ind.description,
        price: ind.price,
        category: ind.category,
        features: ind.features
      },
      { onConflict: 'slug' }
    );

    if (error) {
      console.error(`Failed to seed ${ind.slug}:`, error);
    } else {
      console.log(`Seeded ${ind.slug}`);
    }
  }
}

seed().then(() => console.log('Done'));
```

### What Each Part Does

- `dotenv` — Loads `.env` so `process.env` has the vars
- `upsert` — Insert or update on conflict; `onConflict: 'slug'` uses the unique slug
- `indicators` — Import from your existing data file

## Step 2: Add dotenv and tsx for Running the Script

```bash
pnpm add dotenv
pnpm add -D tsx
```

Add to `package.json` scripts:

```json
{
  "scripts": {
    "seed": "tsx scripts/seed-indicators.ts"
  }
}
```

## Step 3: Run the Seed

```bash
pnpm run seed
```

Expected output:

```
Seeded ma-crossover
Seeded rsi-momentum
Seeded bollinger-bands
Done
```

## Step 4: Verify in Supabase

1. Supabase Dashboard → **Table Editor** → `indicators`
2. Confirm rows exist with slug, name, price, etc.

## Step 5: Deprecate Static indicators.ts

Option A: Keep the file for the seed script only; add a comment:

```typescript
// Used only for initial seed (scripts/seed-indicators.ts).
// Production data comes from Supabase.
```

Option B: Move the data into the seed script and delete `indicators.ts`; the seed becomes self-contained.

## Step 6: Verify Routes

- Visit `/indicators` — Should show seeded indicators from the database
- Visit `/indicators/ma-crossover` — Should show the MA Crossover indicator
- Visit `/indicators/nonexistent` — Should show 404

## Hands-On Checklist

1. [ ] Create `scripts/seed-indicators.ts`
2. [ ] Add `dotenv` and `tsx`
3. [ ] Add `seed` script to package.json
4. [ ] Run `pnpm run seed`
5. [ ] Verify data in Supabase Table Editor
6. [ ] Test `/indicators` and `/indicators/[slug]` routes

## Git Checkpoint

```bash
git add scripts/ package.json pnpm-lock.yaml
git commit -m "Add seed script and migrate indicator data to database"
```

---

**Next up:** Supabase Auth—sign up, sign in, session in layout.
