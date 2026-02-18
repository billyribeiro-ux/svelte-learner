const e=`---
title: Supabase Setup
module: 8
order: 1
concepts:
  - Supabase project creation
  - Connection strings and env vars
  - @supabase/supabase-js
  - Server-side Supabase client
---

## Key Concepts

- **Supabase** — Hosted PostgreSQL with auth, real-time, storage
- **Project URL and keys** — Anon key (client-safe with RLS), service role key (server-only)
- **$lib/server/supabase.ts** — Server-side client creation

## Why Supabase

Supabase combines database and authentication in one service. We use it because it reduces integrations and has excellent SvelteKit examples. The anon key is safe for client use with Row Level Security; the service role bypasses RLS for admin operations.

## Step 1: Create Supabase Project

1. Go to [supabase.com](https://supabase.com) and create an account
2. Create a new project
3. Note your Project URL and keys (Settings > API)

## Step 2: Environment Variables

Add to \`.env\`:

\`\`\`
PUBLIC_SUPABASE_URL=https://xxx.supabase.co
PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...
\`\`\`

Add to \`.env.example\` (without values) so others know what's needed.

## Step 3: Install and Create Client

\`\`\`bash
pnpm add @supabase/supabase-js
\`\`\`

Create \`src/lib/server/supabase.ts\`:

\`\`\`typescript
import { createClient } from '@supabase/supabase-js';
import { env as publicEnv } from '$env/dynamic/public';
import { env as privateEnv } from '$env/dynamic/private';

export function createServerClient() {
  return createClient(publicEnv.PUBLIC_SUPABASE_URL, privateEnv.SUPABASE_SERVICE_ROLE_KEY);
}
\`\`\`

**Why two env imports?** In SvelteKit, \`$env/dynamic/private\` only has variables *without* the \`PUBLIC_\` prefix (server-only). The URL is in \`PUBLIC_SUPABASE_URL\`, so we get it from \`$env/dynamic/public\`. The service role key stays in private—never exposed to the client.

## Expected Output

- \`pnpm dev\` runs without errors
- \`createServerClient()\` returns a Supabase client (used in server-side code only)
- No keys in client bundle—check with build analyzer if curious

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add Supabase and server client setup"
\`\`\`
`;export{e as default};
