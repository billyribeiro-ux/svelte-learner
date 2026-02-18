const e=`---
title: Derived State
---

# Derived State

When one value depends on another, you don't need to manually keep them in sync. Svelte 5's \`$derived\` and \`$derived.by\` runes compute values automatically from reactive dependencies.

**Use \`$derived\` for computed values.** Use \`$effect\` for side effects (localStorage, fetch, subscriptions). Don't use \`$effect\` to compute a value and store it—that's what \`$derived\` is for.

## $derived for Simple Expressions

Use \`$derived\` when your computed value is a simple expression:

\`\`\`svelte
<script>
  let symbols = $state(['AAPL', 'GOOGL', 'MSFT', 'NVDA']);
  let count = $derived(symbols.length);
<\/script>

<p>You're watching {count} stocks</p>
\`\`\`

Whenever \`symbols\` changes, \`count\` is recalculated—and only when \`count\` is actually used.

## $derived.by for Complex Logic

For multi-line or complex computations, use \`$derived.by\`:

\`\`\`svelte
<script>
  let symbols = $state(['AAPL', 'GOOGL', 'MSFT', 'NVDA']);
  let filter = $state('');

  let filteredSymbols = $derived.by(() => {
    const lower = filter.toLowerCase();
    return symbols.filter(s => s.toLowerCase().includes(lower));
  });

  let summary = $derived.by(() => ({
    total: symbols.length,
    filtered: filteredSymbols.length,
    message: filteredSymbols.length === 0 ? 'No symbols match' : \`\${filteredSymbols.length} match(es)\`
  }));
<\/script>

<input bind:value={filter} placeholder="Filter symbols..." />
<p>{summary.message}</p>
<ul>
  {#each filteredSymbols as symbol}
    <li>{symbol}</li>
  {/each}
</ul>
\`\`\`

## Trading Watchlist: Price Summary

Imagine each symbol has a price. Derive total value and percentage allocation:

\`\`\`svelte
<script>
  let holdings = $state([
    { symbol: 'AAPL', shares: 10, price: 175 },
    { symbol: 'GOOGL', shares: 5, price: 140 },
    { symbol: 'MSFT', shares: 8, price: 380 }
  ]);

  let totalValue = $derived.by(() =>
    holdings.reduce((sum, h) => sum + h.shares * h.price, 0)
  );

  let allocations = $derived.by(() =>
    holdings.map(h => ({
      ...h,
      value: h.shares * h.price,
      pct: totalValue > 0 ? ((h.shares * h.price) / totalValue * 100).toFixed(1) : '0'
    }))
  );
<\/script>

<div class="portfolio">
  <h2>Portfolio Summary</h2>
  <p class="total">Total Value: \${totalValue.toLocaleString()}</p>
  <ul>
    {#each allocations as alloc}
      <li>
        {alloc.symbol}: {alloc.shares} shares @ \${alloc.price} = \${alloc.value.toLocaleString()} ({alloc.pct}%)
      </li>
    {/each}
  </ul>
</div>
\`\`\`

## Rules for $derived

- **Read-only**: Don't assign to derived values—they're computed from other state
- **Reactive**: Any \`$state\` or \`$derived\` read inside becomes a dependency
- **Efficient**: Svelte only recomputes when dependencies change and the value is used

## Key Takeaways

- \`$derived(expr)\` for simple computed values
- \`$derived.by(() => { ... })\` for complex logic
- Derived values update automatically when dependencies change
- Use for filtered lists, totals, percentages, and any value derived from state
`;export{e as default};
