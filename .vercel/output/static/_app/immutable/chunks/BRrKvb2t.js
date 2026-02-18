const n=`---
title: Side Effects & $effect
---

# Side Effects & $effect

Sometimes you need to *do* something when state changes—sync to localStorage, fetch data, log for debugging. The \`$effect\` rune runs a callback whenever its reactive dependencies change, and supports cleanup.

## Basic $effect

\`\`\`svelte
<script>
  let symbols = $state(['AAPL', 'GOOGL', 'MSFT']);

  $effect(() => {
    console.log('Watchlist updated:', symbols);
  });
<\/script>
\`\`\`

The effect runs once on mount and again whenever \`symbols\` changes. Svelte tracks which reactive values you read and re-runs the effect when they change.

## localStorage Sync

A common use case: persist the watchlist so it survives page reloads.

\`\`\`svelte
<script>
  const STORAGE_KEY = 'trading-watchlist';

  let symbols = $state(
    typeof window !== 'undefined'
      ? JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
      : []
  );

  $effect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(symbols));
    }
  });
<\/script>

<ul>
  {#each symbols as symbol}
    <li>{symbol}</li>
  {/each}
</ul>
\`\`\`

## Cleanup Function

Return a function from \`$effect\` to run cleanup when the effect re-runs or the component unmounts:

\`\`\`svelte
<script>
  let symbols = $state(['AAPL', 'GOOGL']);

  $effect(() => {
    const id = setInterval(() => {
      console.log('Current watchlist:', symbols);
    }, 5000);

    return () => {
      clearInterval(id);
    };
  });
<\/script>
\`\`\`

## Trading Watchlist: Persist & Restore

\`\`\`svelte
<script>
  const STORAGE_KEY = 'trading-watchlist';

  let symbols = $state([]);

  // Load from localStorage on init
  $effect(() => {
    if (typeof window === 'undefined') return;
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        symbols = JSON.parse(stored);
      } catch (_) {}
    }
  });

  // Save to localStorage when symbols change
  $effect(() => {
    if (typeof window === 'undefined' || symbols.length === 0) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(symbols));
  });

  function addSymbol(sym) {
    const s = sym.trim().toUpperCase();
    if (s && !symbols.includes(s)) symbols = [...symbols, s];
  }

  function removeSymbol(sym) {
    symbols = symbols.filter(x => x !== sym);
  }
<\/script>

<div class="watchlist">
  <input
    placeholder="Add symbol"
    onkeydown={(e) => {
      if (e.key === 'Enter') addSymbol(e.currentTarget.value);
    }}
  />
  <ul>
    {#each symbols as symbol}
      <li>
        {symbol}
        <button onclick={() => removeSymbol(symbol)}>×</button>
      </li>
    {/each}
  </ul>
</div>
\`\`\`

**Note**: A single init + persist pattern is usually cleaner—combine into one effect or use \`onMount\` for initial load. The above shows the pattern.

## When to Use $effect

- Syncing to localStorage, sessionStorage
- Subscribing to external APIs or WebSockets
- Running imperative DOM code (e.g., chart libraries)
- Logging or analytics on state change

## When NOT to Use $effect

- Computing a value from state → use \`$derived\`
- Updating the DOM from state → write declarative markup

## Key Takeaways

- \`$effect(() => { ... })\` runs when reactive dependencies change
- Return a function for cleanup (interval, subscription, etc.)
- Use for side effects: localStorage, fetch, subscriptions
- Prefer \`$derived\` for computed values; reserve \`$effect\` for actual side effects
`;export{n as default};
