const n=`---
title: Snippets
---

# Snippets

Svelte 5 introduces **snippets**—reusable blocks of markup that you can pass as props or render with \`{@render}\`. They replace slot-based content patterns and enable flexible component composition.

## {#snippet} Definition

Define a snippet with \`{#snippet name(args)}\`:

\`\`\`svelte
<script>
  let { header, rows } = $props();
<\/script>

<div class="card">
  {#if header}
    {@render header()}
  {/if}
  <ul>
    {#each rows as row}
      <li>{@render row(row)}</li>
    {/each}
  </ul>
</div>
\`\`\`

The parent passes snippets as props and the child renders them with \`{@render snippet()}\`.

## {@render} Usage

Use \`{@render}\` to render a snippet. Pass arguments if the snippet accepts them:

\`\`\`svelte
{@render header()}
{@render row(item)}
{@render children?.()}
\`\`\`

## Children Snippet

A common pattern: a component accepts content to render inside it. Use a snippet prop—often named \`children\`:

\`\`\`svelte
<!-- Card.svelte -->
<script>
  let { title, children } = $props();
<\/script>

<div class="card">
  <h2>{title}</h2>
  {#if children}
    {@render children()}
  {/if}
</div>
\`\`\`

Parent:

\`\`\`svelte
<Card title="Watchlist">
  {#snippet children()}
    <ul>
      {#each symbols as symbol}
        <li>{symbol}</li>
      {/each}
    </ul>
  {/snippet}
</Card>
\`\`\`

## Snippets with Arguments

Snippets can receive arguments for dynamic content:

\`\`\`svelte
<!-- StockCard.svelte -->
<script>
  let { stock, children } = $props();
<\/script>

<div class="stock-card">
  <span class="symbol">{stock.symbol}</span>
  {#if children}
    {@render children(stock)}
  {/if}
</div>
\`\`\`

Parent passes a snippet that receives \`stock\`:

\`\`\`svelte
<StockCard stock={stock}>
  {#snippet children(s)}
    <p>\${s.price} — {s.change}%</p>
  {/snippet}
</StockCard>
\`\`\`

## Trading Watchlist: Flexible List

A watchlist component that lets the parent customize how each item is rendered:

\`\`\`svelte
<!-- Watchlist.svelte -->
<script>
  let { symbols = [], itemSnippet } = $props();
<\/script>

<div class="watchlist">
  <h2>Trading Watchlist</h2>
  <ul>
    {#each symbols as symbol (symbol)}
      <li>
        {#if itemSnippet}
          {@render itemSnippet(symbol)}
        {:else}
          <span>{symbol}</span>
        {/if}
      </li>
    {/each}
  </ul>
</div>
\`\`\`

Usage with custom rendering:

\`\`\`svelte
<script>
  import Watchlist from '$lib/components/Watchlist.svelte';

  let symbols = $state(['AAPL', 'GOOGL', 'MSFT']);
  let prices = $state({ AAPL: 175, GOOGL: 140, MSFT: 380 });
<\/script>

<Watchlist symbols={symbols}>
  {#snippet itemSnippet(symbol)}
    <span class="symbol">{symbol}</span>
    <span class="price">\${prices[symbol] ?? '—'}</span>
  {/snippet}
</Watchlist>
\`\`\`

## Snippet vs Slot (Svelte 4 → 5 Migration)

We use **only** Svelte 5 syntax in this course. If you see Svelte 4 code elsewhere, migrate it as follows:

**Svelte 4 (deprecated—do not use):**

\`\`\`svelte
<!-- Card.svelte -->
<div class="card">
  <h2>{title}</h2>
  <slot />
</div>
\`\`\`

**Svelte 5 (snippet):**

\`\`\`svelte
<!-- Card.svelte -->
<script>
  let { title, children } = $props();
<\/script>
<div class="card">
  <h2>{title}</h2>
  {#if children}
    {@render children()}
  {/if}
</div>
\`\`\`

Snippets are more powerful:
- Snippets can take arguments
- Snippets are first-class—you can pass multiple, rename them, and compose them
- No special \`children\` magic—you declare it as a prop

## Key Takeaways

- \`{#snippet name(args)}\` defines a reusable block of markup
- \`{@render snippet()}\` renders a snippet; pass args if needed
- Use a \`children\` snippet prop for default content slots
- Snippets with arguments enable flexible, data-driven rendering
- Perfect for customizable lists, cards, and layout components
`;export{n as default};
