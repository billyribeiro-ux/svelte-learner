const n=`---
title: Error Handling and Loading States
---

## +error.svelte

Create a custom error page. It receives \`$page.error\` and \`$page.status\`:

\`\`\`svelte
<script lang="ts">
  import { page } from '$app/stores';
<\/script>

<h1>{$page.status}</h1>
<p>{$page.error?.message}</p>
\`\`\`

## Nested Error Boundaries

Errors bubble to the nearest \`+error.svelte\`. Use nested layouts for scoped error handling.

## Loading States

SvelteKit provides loading indicators. Use \`{#await}\` in templates for client-side async:

\`\`\`svelte
{#await somePromise}
  <p>Loading...</p>
{:then data}
  <Display {data} />
{:catch err}
  <p>Error: {err.message}</p>
{/await}
\`\`\`

## onNavigate and afterNavigate

From \`$app/navigation\`—run code when navigating (e.g., show a progress bar).

## Hands-On

Add custom 404 and 500 error pages. Add loading transitions between routes.
`;export{n as default};
