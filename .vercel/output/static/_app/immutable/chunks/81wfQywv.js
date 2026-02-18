const n=`---
title: Composition & Events
---

# Composition & Events

Svelte apps are built by composing components into a hierarchy. Understanding component lifecycle, event handling, and debugging tools helps you build robust trading watchlist features.

## Component Hierarchy

Components nest naturally. A page might contain a \`Watchlist\`, which contains \`StockCard\` components, which contain buttons. Data flows **down** via props; events flow **up** via callbacks.

\`\`\`
+page.svelte
  └── Watchlist (symbols, onRemove)
        └── StockCard (symbol, onRemove) × N
              └── button (onclick)
\`\`\`

## onMount

Run code when a component is added to the DOM:

\`\`\`svelte
<script>
  import { onMount } from 'svelte';

  let symbols = $state([]);

  onMount(() => {
    // Load watchlist from API on first render
    fetch('/api/watchlist')
      .then(r => r.json())
      .then(data => { symbols = data.symbols; });
  });
<\/script>
\`\`\`

\`onMount\` receives a function that runs once. Return a cleanup function to run when the component is destroyed:

\`\`\`svelte
onMount(() => {
  const ws = new WebSocket('wss://quotes.example.com');
  ws.onmessage = (e) => { /* update prices */ };

  return () => ws.close();
});
\`\`\`

## Event Handling (Svelte 5)

In Svelte 5, use standard HTML attribute names: \`onclick\`, \`onkeydown\`, etc. (not \`on:click\`). Pass callback props from parent to child for event handling:

\`\`\`svelte
<!-- StockCard.svelte - child receives onRemove callback -->
<button onclick={() => onRemove?.(symbol)}>Remove</button>
\`\`\`

The parent passes the handler:

\`\`\`svelte
<StockCard {symbol} price={prices[symbol]} onRemove={remove} />
\`\`\`

Callback props are the preferred pattern in Svelte 5—explicit, typed, and easy to debug.

## $inspect for Debugging

Svelte 5's \`$inspect\` rune logs whenever a value changes—great for debugging reactivity:

\`\`\`svelte
<script>
  let symbols = $state(['AAPL', 'GOOGL']);

  $inspect('symbols', symbols);
<\/script>
\`\`\`

Or with a callback for custom logic:

\`\`\`svelte
$inspect('symbols', (value) => {
  console.log('symbols changed to:', value);
  return value;
});
\`\`\`

\`$inspect\` only runs in dev mode. Remove or comment it out for production.

## Trading Watchlist: Composition Example

**StockCard.svelte** (leaf component):

\`\`\`svelte
<script>
  let { symbol, price, onRemove } = $props();
<\/script>

<li class="stock-card">
  <span class="symbol">{symbol}</span>
  <span class="price">\${price ?? '—'}</span>
  <button onclick={() => onRemove?.(symbol)}>×</button>
</li>
\`\`\`

**Watchlist.svelte** (container):

\`\`\`svelte
<script>
  import { onMount } from 'svelte';
  import StockCard from './StockCard.svelte';

  let symbols = $state([]);
  let prices = $state({});

  onMount(async () => {
    const res = await fetch('/api/watchlist');
    const data = await res.json();
    symbols = data.symbols ?? [];
  });

  function remove(sym) {
    symbols = symbols.filter(s => s !== sym);
  }
<\/script>

<div class="watchlist">
  <h2>Trading Watchlist</h2>
  <ul>
    {#each symbols as symbol (symbol)}
      <StockCard {symbol} price={prices[symbol]} onRemove={remove} />
    {/each}
  </ul>
</div>
\`\`\`

**+page.svelte** (page):

\`\`\`svelte
<script>
  import Watchlist from '$lib/components/Watchlist.svelte';
<\/script>

<main>
  <h1>Dashboard</h1>
  <Watchlist />
</main>
\`\`\`

## Key Takeaways

- Components form a tree; data flows down, events flow up
- \`onMount\` runs when the component mounts; return a function for cleanup
- Use callback props (\`onRemove\`, \`onAdd\`) for parent-child communication
- \`$inspect\` helps debug reactive state in development
- Keep leaf components dumb; containers handle data and side effects
`;export{n as default};
