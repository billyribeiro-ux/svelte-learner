const e=`---
title: OAuth (Optional)
module: 9
order: 5
concepts:
  - Google/GitHub provider in Supabase
  - Callback URL
  - signInWithOAuth, auth/callback route
---

## Key Concepts

- **OAuth flow** — Redirect to provider, callback with code, exchange for session
- **Callback route** — auth/callback/+server.ts handles return from Google/GitHub
- **Supabase** — Handles most of the flow

## Step 1: Enable Provider in Supabase

Supabase Dashboard → Authentication → Providers → Enable Google (or GitHub). Add your OAuth client ID and secret. Set redirect URL to \`https://yourdomain.com/auth/callback\` (for local: \`http://localhost:5173/auth/callback\`).

## Step 2: Auth Callback Route

Create \`src/routes/auth/callback/+server.ts\`:

\`\`\`typescript
import { redirect } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ url, locals }) => {
  const code = url.searchParams.get('code');
  const next = url.searchParams.get('next') ?? '/dashboard';

  if (code) {
    await locals.supabase.auth.exchangeCodeForSession(code);
  }

  throw redirect(302, next);
};
\`\`\`

Supabase redirects to \`/auth/callback?code=...\` after the user authorizes. We exchange the code for a session; Supabase sets the cookie automatically.

## Step 3: Sign In with Google Button

Client-side: call \`supabase.auth.signInWithOAuth({ provider: 'google' })\` and redirect to the returned URL. Or use a form that POSTs to an action which does the same server-side.

## Expected Output

- Click "Sign in with Google" → redirect to Google → authorize → redirect back to \`/auth/callback\` → exchange code → redirect to dashboard
- Session cookie set; user is logged in

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add OAuth sign-in (optional)"
\`\`\`
`;export{e as default};
