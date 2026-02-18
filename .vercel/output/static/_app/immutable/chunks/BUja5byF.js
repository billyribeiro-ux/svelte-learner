const n=`---
title: Reactivity & State
---

# Reactivity & State

Svelte 5's reactivity is built on **runes**—special functions that tell the compiler which values are reactive. The \`$state\` rune is the foundation for reactive variables.

## The $state Rune

Declare reactive state with \`$state\`:

\`\`\`svelte
<script>
  let symbols = $state(['AAPL', 'GOOGL', 'MSFT']);
  let newSymbol = $state('');
<\/script>
\`\`\`

When you update \`symbols\` or \`newSymbol\`, Svelte automatically updates the DOM. No \`setState\` or \`ref\`—just mutate the value.

## Reactive Variables in the Markup

Use state directly in your template. The component re-renders when state changes:

\`\`\`svelte
<p>Watching {symbols.length} stocks</p>
<input value={newSymbol} />
\`\`\`

## Two-Way Binding: bind:value

To sync an input with state bidirectionally, use \`bind:value\`:

\`\`\`svelte
<script>
  let newSymbol = $state('');
<\/script>

<input bind:value={newSymbol} placeholder="Add symbol (e.g., AAPL)" />
<p>You typed: {newSymbol}</p>
\`\`\`

When the user types, \`newSymbol\` updates. When you change \`newSymbol\` in code, the input updates.

## Event Handlers

Handle user events with \`on:\` directives:

\`\`\`svelte
<script>
  let symbols = $state(['AAPL', 'GOOGL', 'MSFT']);
  let newSymbol = $state('');

  function addSymbol() {
    const trimmed = newSymbol.trim().toUpperCase();
    if (trimmed && !symbols.includes(trimmed)) {
      symbols = [...symbols, trimmed];
      newSymbol = '';
    }
  }

  function removeSymbol(symbol) {
    symbols = symbols.filter(s => s !== symbol);
  }
<\/script>

<input bind:value={newSymbol} onkeydown={(e) => e.key === 'Enter' && addSymbol()} />
<button onclick={addSymbol}>Add</button>

<ul>
  {#each symbols as symbol}
    <li>
      {symbol}
      <button onclick={() => removeSymbol(symbol)}>Remove</button>
    </li>
  {/each}
</ul>
\`\`\`

**Note**: In Svelte 5, we reassign \`symbols\` to trigger reactivity (e.g., \`symbols = [...symbols, trimmed]\`). For objects, reassign or mutate—the \`$state\` rune tracks changes.

## Complete Watchlist Example

\`\`\`svelte
<script>
  let symbols = $state(['AAPL', 'GOOGL', 'MSFT', 'NVDA']);
  let newSymbol = $state('');
  let error = $state('');

  function addSymbol() {
    const trimmed = newSymbol.trim().toUpperCase();
    if (!trimmed) return;
    if (symbols.includes(trimmed)) {
      error = \`\${trimmed} is already in your watchlist\`;
      return;
    }
    symbols = [...symbols, trimmed];
    newSymbol = '';
    error = '';
  }

  function removeSymbol(symbol) {
    symbols = symbols.filter(s => s !== symbol);
  }
<\/script>

<div class="watchlist">
  <h2>Trading Watchlist</h2>
  <div class="add-form">
    <input
      bind:value={newSymbol}
      placeholder="Add symbol (e.g., AAPL)"
      onkeydown={(e) => e.key === 'Enter' && addSymbol()}
    />
    <button onclick={addSymbol}>Add</button>
  </div>
  {#if error}
    <p class="error">{error}</p>
  {/if}
  <ul>
    {#each symbols as symbol}
      <li>
        <span>{symbol}</span>
        <button onclick={() => removeSymbol(symbol)}>×</button>
      </li>
    {/each}
  </ul>
</div>

<style>
  .add-form { display: flex; gap: 0.5rem; margin-bottom: 0.5rem; }
  .error { color: #dc2626; font-size: 0.875rem; }
</style>
\`\`\`

## Key Takeaways

- \`$state()\` creates reactive variables
- Use \`bind:value\` for two-way input binding
- Use \`onclick\`, \`onkeydown\`, etc. for event handlers (Svelte 5 uses standard HTML attribute names)
- Reassign state (e.g., \`symbols = [...]\`) to trigger updates
`;export{n as default};
