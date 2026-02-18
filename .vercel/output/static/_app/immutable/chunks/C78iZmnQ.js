const n=`---
title: Control Flow Templates
---

# Control Flow Templates

Svelte's template syntax includes blocks for conditional rendering, iteration, and async operations. These keep your markup declarative and easy to read.

## {#if} / {:else} / {/if}

Render content conditionally:

\`\`\`svelte
<script>
  let symbols = $state(['AAPL', 'GOOGL']);
  let showPrices = $state(false);
<\/script>

{#if symbols.length === 0}
  <p>Your watchlist is empty. Add some symbols!</p>
{:else if symbols.length < 3}
  <p>Add more symbols to diversify your watchlist.</p>
{:else}
  <p>You're watching {symbols.length} stocks.</p>
{/if}

{#if showPrices}
  <button onclick={() => showPrices = false}>Hide prices</button>
{:else}
  <button onclick={() => showPrices = true}>Show prices</button>
{/if}
\`\`\`

## {#each} with Key

Iterate over lists. Always use a key for dynamic lists so Svelte can track items correctly when reordering or removing:

\`\`\`svelte
<script>
  let stocks = $state([
    { id: 1, symbol: 'AAPL', price: 175 },
    { id: 2, symbol: 'GOOGL', price: 140 },
    { id: 3, symbol: 'MSFT', price: 380 }
  ]);
<\/script>

<ul>
  {#each stocks as stock (stock.id)}
    <li>
      {stock.symbol}: \${stock.price}
    </li>
  {/each}
</ul>
\`\`\`

The \`(stock.id)\` is the **key**—it must be unique. Use a stable identifier (id, symbol, etc.) so Svelte knows which DOM nodes to update.

### each with index

\`\`\`svelte
{#each symbols as symbol, i}
  <li>{i + 1}. {symbol}</li>
{/each}
\`\`\`

### each with empty block

\`\`\`svelte
{#each symbols as symbol (symbol)}
  <li>{symbol}</li>
{:else}
  <p>No symbols in your watchlist.</p>
{/each}
\`\`\`

## {#await} for Promises

Handle async data with \`{#await}\`:

\`\`\`svelte
<script>
  let quotePromise = $state(fetchQuote('AAPL'));

  async function fetchQuote(symbol) {
    const res = await fetch(\`/api/quote/\${symbol}\`);
    return res.json();
  }

  function refresh() {
    quotePromise = fetchQuote('AAPL');
  }
<\/script>

{#await quotePromise}
  <p>Loading quote...</p>
{:then quote}
  <div class="quote">
    <h3>{quote.symbol}</h3>
    <p>\${quote.price}</p>
    <button onclick={refresh}>Refresh</button>
  </div>
{:catch err}
  <p>Error: {err.message}</p>
{/await}
\`\`\`

## Trading Watchlist: Full Example

\`\`\`svelte
<script>
  let symbols = $state(['AAPL', 'GOOGL', 'MSFT']);
  let newSymbol = $state('');
  let loading = $state(false);

  async function addSymbol() {
    const s = newSymbol.trim().toUpperCase();
    if (!s || symbols.includes(s)) return;
    loading = true;
    try {
      const res = await fetch(\`/api/validate/\${s}\`);
      const { valid } = await res.json();
      if (valid) symbols = [...symbols, s];
    } finally {
      loading = false;
      newSymbol = '';
    }
  }

  function removeSymbol(sym) {
    symbols = symbols.filter(x => x !== sym);
  }
<\/script>

<div class="watchlist">
  <h2>Trading Watchlist</h2>

  {#if loading}
    <p>Adding symbol...</p>
  {:else}
    <input bind:value={newSymbol} placeholder="Add symbol" onkeydown={(e) => e.key === 'Enter' && addSymbol()} />
    <button onclick={addSymbol}>Add</button>
  {/if}

  {#if symbols.length === 0}
    <p class="empty">No symbols yet. Add your first stock!</p>
  {:else}
    <ul>
      {#each symbols as symbol (symbol)}
        <li>
          {symbol}
          <button onclick={() => removeSymbol(symbol)}>×</button>
        </li>
      {/each}
    </ul>
  {/if}
</div>
\`\`\`

## Key Takeaways

- \`{#if} / {:else if} / {:else} / {/if}\` for conditionals
- \`{#each items as item (key)}\` — always use a key for dynamic lists
- \`{:else}\` in each for empty state
- \`{#await promise} / {:then value} / {:catch err}\` for async data
`;export{n as default};
