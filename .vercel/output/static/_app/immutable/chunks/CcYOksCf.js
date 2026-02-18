const n=`---
title: Form Actions
module: 6
order: 4
concepts:
  - actions in +page.server.ts
  - formData
  - use:enhance
  - $page.form
---

## Key Concepts

- **actions** — Server-side form handlers exported from \`+page.server.ts\`
- **formData** — Form data from the request (entries, get, getAll)
- **use:enhance** — Progressive enhancement: submit without full reload
- **$page.form** — Result of the last form action (success or failure)

## Why Form Actions for Trading Indicators

A trading indicators site needs forms: add symbol to watchlist, set indicator parameters (period, threshold), save chart preferences. Form actions run on the server—secure, works without JavaScript, and integrates with load/redirect flow.

## Defining actions

Export an \`actions\` object from \`+page.server.ts\`:

\`\`\`typescript
// src/routes/watchlist/+page.server.ts
import { fail } from "@sveltejs/kit";

export async function load() {
  return { watchlist: ["AAPL", "GOOGL"] };
}

export const actions = {
  add: async ({ request }) => {
    const formData = await request.formData();
    const symbol = formData.get("symbol")?.toString().toUpperCase().trim();

    if (!symbol || symbol.length > 5) {
      return fail(400, { symbol, error: "Invalid symbol (1–5 chars)" });
    }

    // In production: save to DB and return updated watchlist
    return { success: true, added: symbol };
  },
  remove: async ({ request }) => {
    const formData = await request.formData();
    const symbol = formData.get("symbol")?.toString();
    // Remove from DB...
    return { success: true, removed: symbol };
  },
};
\`\`\`

## formData

\`request.formData()\` returns a \`FormData\` object:

\`\`\`typescript
const formData = await request.formData();

// Single value
const symbol = formData.get("symbol");        // string | File | null
const period = formData.get("period") ?? "daily";

// Multiple values (e.g. checkboxes)
const indicators = formData.getAll("indicators");  // string[]

// All entries
for (const [key, value] of formData.entries()) {
  console.log(key, value);
}
\`\`\`

For the watchlist add form:

\`\`\`svelte
<form method="POST" action="?/add">
  <input name="symbol" placeholder="Symbol (e.g. AAPL)" maxlength="5" />
  <button type="submit">Add</button>
</form>
\`\`\`

The \`action="?/add"\` invokes the \`add\` action. Without \`?/add\`, SvelteKit uses the default action (first in the object).

## use:enhance

By default, form submit causes a **full page navigation** (the browser reloads). Adding \`use:enhance\` to a form makes SvelteKit intercept the submit, send it via \`fetch\`, and update the page without a reload. Benefits:
- **No flash** — The page doesn't reload; it feels instant
- **\`$page.form\` updates** — You can show success/error messages from the action result
- **Progressive enhancement** — If JavaScript fails, the form still works (full submit)

Use \`use:enhance\` (no arguments) for the default behavior, or pass a callback for custom logic (e.g. reset fields on success):

\`\`\`svelte
<script lang="ts">
  import { enhance } from "$app/forms";
<\/script>

<form
  method="POST"
  action="?/add"
  use:enhance={() => {
    return async ({ result, update }) => {
      if (result.type === "success") {
        // Optionally run custom logic
        await update();
      }
    };
  }}
>
  <input name="symbol" placeholder="Symbol" required />
  <button type="submit">Add</button>
</form>
\`\`\`

Simple usage—just prevent default navigation and let SvelteKit update:

\`\`\`svelte
<form method="POST" action="?/add" use:enhance>
  <input name="symbol" placeholder="Symbol" required />
  <button type="submit">Add</button>
</form>
\`\`\`

## $page.form

After a form action runs, \`$page.form\` holds the result:

\`\`\`typescript
// From $app/stores
// $page.form === undefined  → no submission yet
// $page.form === { type: "success", data: { success: true, added: "NVDA" } }
// $page.form === { type: "failure", data: fail(...) return value }
\`\`\`

\`\`\`svelte
<script lang="ts">
  import { page } from "$app/stores";
<\/script>

{#if $page.form?.type === "success" && $page.form.data?.added}
  <p class="success">Added {$page.form.data.added} to watchlist.</p>
{/if}

{#if $page.form?.type === "failure"}
  <p class="error">{$page.form.data?.error ?? "Something went wrong"}</p>
{/if}
\`\`\`

## fail()

Return \`fail(status, data)\` from an action to indicate validation failure without throwing:

\`\`\`typescript
import { fail } from "@sveltejs/kit";

export const actions = {
  add: async ({ request }) => {
    const formData = await request.formData();
    const symbol = (formData.get("symbol") ?? "").toString().toUpperCase().trim();

    if (!/^[A-Z]{1,5}$/.test(symbol)) {
      return fail(400, {
        symbol,
        error: "Symbol must be 1–5 uppercase letters",
      });
    }

    return { success: true, added: symbol };
  },
};
\`\`\`

The \`data\` object is available as \`$page.form.data\` when \`type === "failure"\`.

## Redirect After Success

Redirect after a successful action with \`redirect()\`:

\`\`\`typescript
import { redirect } from "@sveltejs/kit";

export const actions = {
  add: async ({ request }) => {
    const formData = await request.formData();
    const symbol = formData.get("symbol")?.toString().toUpperCase();
    // Save to DB...
    throw redirect(303, "/watchlist");
  },
};
\`\`\`

Use \`303\` for POST-after-redirect (GET to the new URL).

## Concepts Recap

- **actions** — Export from \`+page.server.ts\`; keys are action names
- **formData** — \`request.formData()\`; use \`get\`, \`getAll\`, \`entries\`
- **use:enhance** — Client-side submit; no full reload
- **$page.form** — Result: \`{ type, data }\` for success or failure
- **fail()** — Return validation errors without throwing

## Hands-On: Watchlist Form Action

1. Create \`src/routes/watchlist/+page.server.ts\`:

\`\`\`typescript
import { fail } from "@sveltejs/kit";

let watchlist: string[] = ["AAPL", "GOOGL"];

export async function load() {
  return { watchlist };
}

export const actions = {
  add: async ({ request }) => {
    const formData = await request.formData();
    const symbol = (formData.get("symbol") ?? "").toString().toUpperCase().trim();

    if (!symbol || symbol.length > 5) {
      return fail(400, { symbol, error: "Invalid symbol" });
    }
    if (watchlist.includes(symbol)) {
      return fail(409, { symbol, error: \`\${symbol} already in watchlist\` });
    }

    watchlist = [...watchlist, symbol];
    return { success: true, added: symbol, watchlist };
  },
  remove: async ({ request }) => {
    const formData = await request.formData();
    const symbol = formData.get("symbol")?.toString() ?? "";
    watchlist = watchlist.filter((s) => s !== symbol);
    return { success: true, removed: symbol, watchlist };
  },
};
\`\`\`

2. Create \`src/routes/watchlist/+page.svelte\`:

\`\`\`svelte
<script lang="ts">
  import { page } from "$app/stores";
  import type { PageData } from "./$types";

  let { data }: { data: PageData } = $props();
<\/script>

<h1>Watchlist</h1>

<form method="POST" action="?/add" use:enhance>
  <input
    name="symbol"
    placeholder="Symbol (e.g. AAPL)"
    value={$page.form?.type === "failure" ? $page.form.data?.symbol : ""}
    maxlength="5"
  />
  <button type="submit">Add</button>
  {#if $page.form?.type === "failure" && $page.form.data?.error}
    <span class="error">{$page.form.data.error}</span>
  {/if}
</form>

<ul>
  {#each data.watchlist as symbol (symbol)}
    <li>
      {symbol}
      <form method="POST" action="?/remove" use:enhance style="display:inline">
        <input type="hidden" name="symbol" value={symbol} />
        <button type="submit">×</button>
      </form>
    </li>
  {/each}
</ul>
\`\`\`

3. Test: add NVDA, add invalid symbol, remove a symbol.

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add form actions: actions, formData, use:enhance, $page.form"
\`\`\`

---

**Next up:** API routes—+server.ts, GET/POST, json(), request.json().
`;export{n as default};
