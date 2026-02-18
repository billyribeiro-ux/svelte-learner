const n=`---
title: Props
---

# Props

Components receive data from their parent via **props**. In Svelte 5, you declare props with the \`$props()\` rune, which supports default values and typed props.

## Basic $props

\`\`\`svelte
<script>
  let { symbols = [] } = $props();
<\/script>

<ul>
  {#each symbols as symbol}
    <li>{symbol}</li>
  {/each}
</ul>
\`\`\`

The parent passes \`symbols\`:

\`\`\`svelte
<StockList symbols={['AAPL', 'GOOGL', 'MSFT']} />
\`\`\`

## Default Values

Provide defaults directly in the destructuring:

\`\`\`svelte
<script>
  let { symbols = ['AAPL'], title = 'Watchlist' } = $props();
<\/script>

<h2>{title}</h2>
<ul>
  {#each symbols as symbol}
    <li>{symbol}</li>
  {/each}
</ul>
\`\`\`

## Callback Props

Pass functions as props for parent-child communication:

\`\`\`svelte
<!-- StockCard.svelte -->
<script>
  let { symbol, onRemove } = $props();
<\/script>

<li>
  {symbol}
  <button onclick={() => onRemove?.(symbol)}>Remove</button>
</li>
\`\`\`

Parent usage:

\`\`\`svelte
<script>
  let symbols = $state(['AAPL', 'GOOGL', 'MSFT']);

  function handleRemove(symbol) {
    symbols = symbols.filter(s => s !== symbol);
  }
<\/script>

<ul>
  {#each symbols as symbol}
    <StockCard {symbol} onRemove={handleRemove} />
  {/each}
</ul>
\`\`\`

## TypeScript Props

Add types for better DX:

\`\`\`svelte
<script lang="ts">
  interface Props {
    symbols?: string[];
    title?: string;
    onAdd?: (symbol: string) => void;
  }

  let { symbols = [], title = 'Watchlist', onAdd }: Props = $props();
<\/script>

<h2>{title}</h2>
<ul>
  {#each symbols as symbol}
    <li>{symbol}</li>
  {/each}
</ul>
{#if onAdd}
  <button onclick={() => onAdd('NVDA')}>Add NVDA</button>
{/if}
\`\`\`

## Trading Watchlist: Reusable Components

**Watchlist.svelte** (container with symbols and callback):

\`\`\`svelte
<script>
  let { symbols = [], title = 'My Watchlist', onRemove } = $props();
<\/script>

<div class="watchlist">
  <h2>{title}</h2>
  <ul>
    {#each symbols as symbol}
      <li>
        {symbol}
        {#if onRemove}
          <button onclick={() => onRemove(symbol)}>×</button>
        {/if}
      </li>
    {/each}
  </ul>
</div>

<style>
  .watchlist { padding: 1rem; background: #f9fafb; border-radius: 8px; }
</style>
\`\`\`

**Page using Watchlist**:

\`\`\`svelte
<script>
  import Watchlist from '$lib/components/Watchlist.svelte';

  let symbols = $state(['AAPL', 'GOOGL', 'MSFT']);

  function remove(sym) {
    symbols = symbols.filter(s => s !== sym);
  }
<\/script>

<Watchlist symbols={symbols} title="Trading Watchlist" onRemove={remove} />
\`\`\`

## $bindable for Two-Way Binding

Use \`$bindable()\` when the parent should be able to bind to the prop:

\`\`\`svelte
<script>
  let { symbols = $bindable([]) } = $props();
<\/script>
\`\`\`

Then the parent can use \`bind:symbols\`.

## Key Takeaways

- \`$props()\` declares props; destructure with defaults
- Pass functions as props for callbacks (e.g., \`onRemove\`, \`onAdd\`)
- Use TypeScript interfaces for typed props
- Use \`$bindable()\` when the parent needs \`bind:prop\`
`;export{n as default};
