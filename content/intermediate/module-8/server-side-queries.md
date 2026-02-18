---
title: Server-Side Queries
module: 8
order: 4
concepts:
  - +page.server.ts load functions
  - supabase.from().select()
  - Row Level Security basics
  - Error handling with error()
---

## Overview

Replace static `indicators.ts` imports with Supabase queries in `+page.server.ts`. Use the server client from `$lib/server/supabase`. Fetch all indicators for the list page and a single indicator by slug for the detail page; use `error(404)` when not found.

## File Paths

```
src/routes/indicators/
├── +page.server.ts      (create or replace)
└── [slug]/
    └── +page.server.ts  (create or replace)
```

## Step 1: Create Indicators List Load

Create or replace `src/routes/indicators/+page.server.ts` with this **entire** contents:

```typescript
import { createServerClient } from '$lib/server/supabase';

export async function load() {
  const supabase = createServerClient();

  const { data: indicators, error: err } = await supabase
    .from('indicators')
    .select('*')
    .order('name');

  if (err) {
    throw new Error(`Failed to load indicators: ${err.message}`);
  }

  return {
    indicators: indicators ?? []
  };
}
```

### What Each Part Does

- `createServerClient()` — From previous lesson; uses service role (bypasses RLS)
- `supabase.from('indicators')` — Table name
- `.select('*')` — All columns; use `.select('id, slug, name, price')` for specific columns
- `.order('name')` — Sort by name ascending
- `indicators ?? []` — Default to empty array if null

## Step 2: Create Indicator Detail Load

Create or replace `src/routes/indicators/[slug]/+page.server.ts` with this **entire** contents:

```typescript
import { error } from '@sveltejs/kit';
import { createServerClient } from '$lib/server/supabase';

export async function load({ params }) {
  const slug = params.slug;
  const supabase = createServerClient();

  const { data: indicator, error: err } = await supabase
    .from('indicators')
    .select('*')
    .eq('slug', slug)
    .single();

  if (err) {
    if (err.code === 'PGRST116') {
      throw error(404, `Indicator "${slug}" not found`);
    }
    throw new Error(`Failed to load indicator: ${err.message}`);
  }

  if (!indicator) {
    throw error(404, `Indicator "${slug}" not found`);
  }

  const { data: related } = await supabase
    .from('indicators')
    .select('*')
    .eq('category', indicator.category)
    .neq('id', indicator.id)
    .limit(2);

  return {
    indicator,
    related: related ?? []
  };
}
```

### What Each Part Does

- `params.slug` — From URL `/indicators/ma-crossover` → `slug === 'ma-crossover'`
- `.eq('slug', slug)` — Where clause
- `.single()` — Expect one row; returns error if 0 or 2+
- `PGRST116` — PostgREST code for "no rows returned"
- `error(404, message)` — SvelteKit helper; shows `+error.svelte` with 404
- Related query — Same category, exclude current; limit 2

## Step 3: Update Page Components to Use data

Your `indicators/+page.svelte` should receive `data` from the load:

```svelte
<script lang="ts">
  import type { PageData } from './$types';

  let { data }: { data: PageData } = $props();
</script>

<!-- Use data.indicators instead of importing from $lib/data/indicators -->
{#each data.indicators as indicator (indicator.id)}
  ...
{/each}
```

Your `indicators/[slug]/+page.svelte` already uses `data.indicator` and `data.related` from the load—no change if you had a universal `+page.ts` before; just ensure the file is `+page.server.ts` now so it runs only on the server.

## Step 4: Add TypeScript Types (Optional but Recommended)

Create `src/lib/types/database.ts`:

```typescript
export interface Indicator {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  price_stripe_id: string | null;
  category: string;
  features: string[];
  created_at: string;
}
```

Use in load: `import type { Indicator } from '$lib/types/database'` and type the return.

## Expected Output

- `/indicators` shows indicators from the database (or empty if not seeded yet)
- `/indicators/ma-crossover` shows the indicator or 404
- No more imports from `$lib/data/indicators` in these routes

## Hands-On Checklist

1. [ ] Create `indicators/+page.server.ts` with load fetching all indicators
2. [ ] Create `indicators/[slug]/+page.server.ts` with load fetching by slug, error(404), related
3. [ ] Update page components to use `data` prop from load
4. [ ] Remove or deprecate `$lib/data/indicators` usage in these routes

## Git Checkpoint

```bash
git add src/routes/indicators
git commit -m "Replace static indicator data with Supabase queries"
```

---

**Next up:** Migrating Indicator Data—seed the database from indicators.ts, then remove it.
