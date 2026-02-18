const e=`---
title: Session in Layout
module: 9
order: 3
concepts:
  - +layout.server.ts
  - getUser() with event.locals.supabase
  - data.user available to all pages
---

## Key Concepts

- **Layout load** — Runs for every child route
- **getUser()** — Validates session cookie, returns User | null
- **data.user** — Passed to layout and all descendants

## Teaching

We already set up \`event.locals.supabase\` in **9.2** via \`hooks.server.ts\`. Every server load and action has access to it. The layout load calls \`locals.supabase.auth.getUser()\` to validate the session cookie and get the current user. That user is returned as \`data.user\` and flows down to all pages.

## Step 1: Root Layout Load

Create or update \`src/routes/+layout.server.ts\`:

\`\`\`typescript
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async ({ locals }) => {
  const { data: { user } } = await locals.supabase.auth.getUser();
  return { user };
};
\`\`\`

## Step 2: Layout Receives data.user

Update \`src/routes/+layout.svelte\` to pass \`data.user\` to Header:

\`\`\`svelte
<script lang="ts">
  let { data } = $props();
<\/script>

<Header user={data.user} />
<main>{@render children()}</main>
\`\`\`

## Expected Output

- Logged-out: \`data.user\` is \`null\`
- Logged-in: \`data.user\` has \`id\`, \`email\`, etc.
- Header can conditionally show "Sign In" vs user email

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add session to layout load"
\`\`\`
`;export{e as default};
