---
title: Supabase Setup
module: 8
order: 1
concepts:
  - Supabase project creation
  - Connection strings and env vars
  - @supabase/supabase-js
  - Server-side Supabase client
---

## Overview

Add Supabase (hosted PostgreSQL with auth, real-time, storage) to your Trading Indicators site. Create a project, install the client, and set up server-side access using the service role key. The anon key is safe for client use with Row Level Security; the service role bypasses RLS for admin and server operations.

## File Paths

```
src/lib/server/
└── supabase.ts

.env
.env.example
```

## Step 1: Create Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign in (GitHub recommended).
2. Click **New project**.
3. Choose an organization (or create one).
4. Enter:
   - **Name:** `trading-indicators`
   - **Database Password:** Save this securely
   - **Region:** Nearest to your users
5. Click **Create new project**. Wait ~2 minutes for provisioning.

### Get Your Keys

1. In the project dashboard, go to **Settings** → **API**.
2. Copy:
   - **Project URL** (e.g. `https://xxx.supabase.co`)
   - **anon public** key (safe for client with RLS)
   - **service_role** key (server-only; bypasses RLS; keep secret)

## Step 2: Add Environment Variables

Create or update `trading-indicators-site/.env`:

```
PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

Replace the placeholder values with your actual URL and keys.

Create or update `.env.example` (commit this; do not commit `.env`):

```
PUBLIC_SUPABASE_URL=
PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

### What Each Var Does

- `PUBLIC_SUPABASE_URL` — Project API URL; `PUBLIC_` means it can be used on the client (for client-side Supabase when needed)
- `PUBLIC_SUPABASE_ANON_KEY` — Public key; safe with RLS policies; used for client-side auth
- `SUPABASE_SERVICE_ROLE_KEY` — Secret; server-only; bypasses RLS for admin operations

## Step 3: Install Supabase Client

```bash
cd trading-indicators-site
pnpm add @supabase/supabase-js
```

## Step 4: Create Server-Side Supabase Client

Create `src/lib/server/supabase.ts` with this **entire** contents:

```typescript
import { createClient } from '@supabase/supabase-js';
import { env as publicEnv } from '$env/dynamic/public';
import { env as privateEnv } from '$env/dynamic/private';

export function createServerClient() {
  const url = publicEnv.PUBLIC_SUPABASE_URL;
  const key = privateEnv.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    throw new Error(
      'Missing Supabase env: PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY must be set in .env'
    );
  }

  return createClient(url, key, {
    auth: { autoRefreshToken: false, persistSession: false }
  });
}
```

### What Each Part Does

- `$env/dynamic/public` — Public env vars (`PUBLIC_*`); available on server and client
- `$env/dynamic/private` — Server-only; `SUPABASE_SERVICE_ROLE_KEY` never reaches the client
- `createClient(url, key, options)` — Supabase client; service role bypasses Row Level Security
- `autoRefreshToken: false`, `persistSession: false` — Server client doesn't manage sessions; browser client does that in the Auth module

## Step 5: Create Browser Client (Optional, for Auth Later)

For client-side auth (login, signup), you'll need a browser client. Create `src/lib/supabaseClient.ts`:

```typescript
import { createBrowserClient } from '@supabase/ssr';

export function createClient() {
  return createBrowserClient(
    import.meta.env.PUBLIC_SUPABASE_URL,
    import.meta.env.PUBLIC_SUPABASE_ANON_KEY
  );
}
```

You'll add `@supabase/ssr` in the Auth module. For now, the server client is enough for database queries.

## Expected Output

- `pnpm dev` runs without errors
- Importing `createServerClient` in `+page.server.ts` works
- Service role key is never in the client bundle (SvelteKit enforces `$lib/server` as server-only)

## Hands-On Checklist

1. [ ] Create Supabase project and copy URL, anon key, service role key
2. [ ] Add vars to `.env` and `.env.example`
3. [ ] Run `pnpm add @supabase/supabase-js`
4. [ ] Create `src/lib/server/supabase.ts` with `createServerClient`
5. [ ] Verify `pnpm dev` runs

## Git Checkpoint

```bash
git add src/lib/server/supabase.ts .env.example package.json pnpm-lock.yaml
git commit -m "Add Supabase and server client setup"
```

---

**Next up:** Schema Design—tables for indicators, profiles, purchases, subscriptions, license_keys.
