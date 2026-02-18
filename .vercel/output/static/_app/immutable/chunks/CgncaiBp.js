const e=`---
title: Auth UI — Sign Up and Sign In
module: 9
order: 2
concepts:
  - /login and /signup routes
  - Form actions with Supabase Auth
  - signUp, signInWithPassword
  - Error handling and redirect
---

## Key Concepts

- **Form actions** — Server-side handlers for login/signup
- **Redirect** — To dashboard or ?redirectTo on success
- **Validation errors** — Display "Invalid email or password" etc.

## Prerequisite

Complete **8.1 Supabase Setup** and **9.1 Auth Overview**.

## Step 0: Auth Server Client (hooks.server.ts)

Auth runs on the server. We need a Supabase client that reads/writes cookies. Install and configure:

\`\`\`bash
pnpm add @supabase/ssr
\`\`\`

Create \`src/hooks.server.ts\`:

\`\`\`typescript
import { createServerClient } from '@supabase/ssr';
import { env as publicEnv } from '$env/dynamic/public';

export const handle = async ({ event, resolve }) => {
  event.locals.supabase = createServerClient(
    publicEnv.PUBLIC_SUPABASE_URL!,
    publicEnv.PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll: () => event.cookies.getAll(),
        setAll: (cookiesToSet) => {
          cookiesToSet.forEach(({ name, value, options }) =>
            event.cookies.set(name, value, options)
          );
        },
      },
    }
  );
  return resolve(event);
};
\`\`\`

Add \`src/app.d.ts\` for the Locals type:

\`\`\`typescript
import type { SupabaseClient } from '@supabase/supabase-js';

declare global {
  namespace App {
    interface Locals {
      supabase: SupabaseClient;
    }
  }
}

export {};
\`\`\`

## Step 1: Login Page and Action

Create \`src/routes/login/+page.svelte\`:

\`\`\`svelte
<script lang="ts">
  import { page } from '$app/stores';

  let { data } = $props();
<\/script>

<h1>Sign In</h1>
<form method="POST" action="?/login" use:enhance>
  <input type="email" name="email" placeholder="Email" required />
  <input type="password" name="password" placeholder="Password" required />
  <button type="submit">Sign In</button>
  {#if $page.form?.type === 'failure' && $page.form.data?.error}
    <p class="error">{$page.form.data.error}</p>
  {/if}
</form>
\`\`\`

Create \`src/routes/login/+page.server.ts\`:

\`\`\`typescript
import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, url }) => {
  const { data: { user } } = await locals.supabase.auth.getUser();
  if (user) throw redirect(302, url.searchParams.get('redirectTo') ?? '/dashboard');
  return {};
};

export const actions: Actions = {
  login: async ({ request, locals, url }) => {
    const formData = await request.formData();
    const email = formData.get('email')?.toString() ?? '';
    const password = formData.get('password')?.toString() ?? '';

    const { error } = await locals.supabase.auth.signInWithPassword({ email, password });
    if (error) return fail(400, { error: error.message });

    throw redirect(302, url.searchParams.get('redirectTo') ?? '/dashboard');
  },
};
\`\`\`

## Step 2: Sign Up Page

Create \`src/routes/signup/+page.svelte\` and \`+page.server.ts\` with a \`signup\` action that calls \`locals.supabase.auth.signUp({ email, password })\`. On success, redirect to \`/dashboard\` or \`redirectTo\`. On error, return \`fail(400, { error })\`.

## Expected Output

- Login with valid credentials: redirect to dashboard
- Login with invalid: error message shown
- Sign up: creates account, redirects (Supabase may require email confirmation depending on project settings)

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add login and signup pages with Supabase Auth"
\`\`\`
`;export{e as default};
