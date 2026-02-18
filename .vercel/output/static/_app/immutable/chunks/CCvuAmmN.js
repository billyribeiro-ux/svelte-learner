const e=`---
title: What is Svelte?
---

# What is Svelte?

Svelte is a modern JavaScript framework that takes a fundamentally different approach from libraries like React or Vue. Rather than shipping a runtime to the browser, Svelte acts as a **compiler** that transforms your components into highly optimized, vanilla JavaScript at build time.

## Framework vs Compiler

**Traditional frameworks** (React, Vue, Angular) ship a runtime library that:
- Runs in the browser alongside your code
- Manages the virtual DOM or reactivity system
- Adds overhead to your bundle size

**Svelte** compiles your \`.svelte\` files into lean, imperative code that:
- Directly updates the DOM when state changes
- Includes only the logic your app actually uses
- Results in smaller bundle sizes and faster runtime performance

## Getting Started: pnpm create svelte

Create a new Svelte project with:

\`\`\`bash
pnpm create svelte
\`\`\`

You'll be prompted to:
- Choose a project name (e.g., \`trading-watchlist\`)
- Select a template: SvelteKit (recommended) or vanilla Svelte + Vite
- Pick options: TypeScript, ESLint, Prettier, Playwright, Vitest

For a trading watchlist app, a SvelteKit project with TypeScript is a great choice.

## Project Structure

A typical SvelteKit project looks like:

\`\`\`
trading-watchlist/
├── src/
│   ├── routes/           # File-based routing (SvelteKit)
│   │   ├── +page.svelte   # Home page
│   │   └── +layout.svelte # Root layout
│   ├── lib/               # Reusable components & utilities
│   │   ├── components/    # Your Svelte components
│   │   └── stores/       # Svelte stores
│   └── app.html          # HTML shell
├── static/               # Static assets
├── package.json
├── svelte.config.js
└── vite.config.js
\`\`\`

For a watchlist app, you might organize:

\`\`\`
src/lib/
├── components/
│   ├── Watchlist.svelte
│   ├── StockCard.svelte
│   └── AddSymbolForm.svelte
├── stores/
│   └── watchlistStore.js
└── types/
    └── stock.ts
\`\`\`

## Svelte 5: The Future

Svelte 5 introduces **runes**—new primitives for reactivity that make state management more explicit and powerful. Throughout this module, we'll use Svelte 5's rune-based syntax.

### Svelte 5 Quick Reference

| Svelte 4 | Svelte 5 |
|----------|----------|
| \`let x = 0\` (reactive with \`$:\`) | \`let x = $state(0)\` |
| \`on:click\` | \`onclick\` (standard HTML attribute) |
| \`on:keydown\` | \`onkeydown\` |
| \`<slot />\` | \`{@render children()}\` (snippets) |
| \`export let prop\` | \`let { prop } = $props()\` |
| \`createEventDispatcher()\` | Callback props (e.g. \`onRemove\`) |

Run your dev server with:

\`\`\`bash
pnpm dev
\`\`\`

And you're ready to build your first Svelte component!
`;export{e as default};
