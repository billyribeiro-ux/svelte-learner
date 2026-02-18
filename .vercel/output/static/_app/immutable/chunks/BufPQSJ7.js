const n=`---
title: Your First Component
---

# Your First Component

Svelte components are \`.svelte\` files that combine logic, markup, and styles into a single, reusable unit. Understanding the anatomy of a component is the first step to building your trading watchlist app.

## .svelte Anatomy

Every Svelte component has three optional sections: **script**, **markup**, and **style**.

\`\`\`svelte
<script>
  // JavaScript/TypeScript logic runs here
<\/script>

<!-- HTML markup with Svelte features -->
<div>Hello, Svelte!</div>

<style>
  /* Scoped CSS for this component */
</style>
\`\`\`

Order matters: \`script\` first, then markup, then \`style\`. The markup is the "template" that gets rendered.

## Script Section

The \`<script>\` block runs once when the component is created. Declare variables, import components, and define functions:

\`\`\`svelte
<script>
  let symbols = $state(['AAPL', 'GOOGL', 'MSFT']);
  let title = 'Trading Watchlist';

  function greet() {
    console.log('Hello from watchlist!');
  }
<\/script>
\`\`\`

In Svelte 5, use the \`$state\` rune for reactive variables so the UI updates when they change.

## Markup Section

The markup is the HTML-like content between \`<script>\` and \`<style>\`. Use curly braces \`{}\` for expressions:

\`\`\`svelte
<h1>{title}</h1>
<p>You're watching {symbols.length} stocks</p>
<ul>
  {#each symbols as symbol}
    <li>{symbol}</li>
  {/each}
</ul>
\`\`\`

## Style Section

Styles in \`<style>\` are **scoped** to this component by default—they don't leak to other components:

\`\`\`svelte
<style>
  h1 {
    color: #1e40af;
    margin-bottom: 1rem;
  }
  ul {
    list-style: none;
    padding: 0;
  }
</style>
\`\`\`

## Importing a Component

To use a component, import it and use it like an HTML tag:

\`\`\`svelte
<script>
  import Watchlist from '$lib/components/Watchlist.svelte';
<\/script>

<Watchlist />
\`\`\`

In SvelteKit, \`$lib\` is an alias for \`src/lib\`, so \`$lib/components/Watchlist.svelte\` points to your component.

## Trading Watchlist: First Component

Putting it together—a simple watchlist component:

\`\`\`svelte
<script>
  let symbols = $state(['AAPL', 'GOOGL', 'MSFT']);
  let title = 'My Watchlist';
<\/script>

<div class="watchlist">
  <h1>{title}</h1>
  <p class="count">Watching {symbols.length} stocks</p>
  <ul>
    {#each symbols as symbol}
      <li>{symbol}</li>
    {/each}
  </ul>
</div>

<style>
  .watchlist {
    padding: 1.5rem;
    background: #f8fafc;
    border-radius: 8px;
    max-width: 320px;
  }
  .count {
    color: #64748b;
    font-size: 0.875rem;
    margin-bottom: 0.75rem;
  }
  ul {
    list-style: none;
    padding: 0;
    margin: 0;
  }
  li {
    padding: 0.5rem;
    background: white;
    border-radius: 4px;
    margin-bottom: 0.25rem;
  }
</style>
\`\`\`

## Using in a Page

In \`src/routes/+page.svelte\`:

\`\`\`svelte
<script>
  import Watchlist from '$lib/components/Watchlist.svelte';
<\/script>

<main>
  <h1>Welcome to Your Trading Dashboard</h1>
  <Watchlist />
</main>
\`\`\`

## Key Takeaways

- \`.svelte\` files have three sections: script, markup, style
- Script runs once; use \`$state\` for reactive data
- Markup uses \`{}\` for expressions and Svelte template syntax
- Styles are scoped by default
- Import components and use them as tags: \`<Watchlist />\`
`;export{n as default};
