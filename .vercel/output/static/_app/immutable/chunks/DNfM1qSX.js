const e=`---
title: Stores and Shared State
---

## When You Need Shared State

Sometimes multiple unrelated components need the same data—theme (dark/light), notifications, user preferences. Passing props through every level gets messy. **Stores** solve this.

## Svelte Stores

Svelte provides \`writable\`, \`readable\`, and \`derived\` stores:

\`\`\`typescript
import { writable, readable, derived } from 'svelte/store';

export const theme = writable<'light' | 'dark'>('light');
export const notifications = writable<Notification[]>([]);
\`\`\`

## Using Stores in Components

The \`$\` prefix auto-subscribes:

\`\`\`svelte
<script lang="ts">
  import { theme } from '$lib/stores/theme';
<\/script>

<p>Current theme: {$theme}</p>
<button onclick={() => theme.set('dark')}>Dark</button>
\`\`\`

## Updating Stores

- \`store.set(value)\` — Replace the value
- \`store.update(fn)\` — Update based on current value: \`count.update(n => n + 1)\`

## Custom Stores with Encapsulated Logic

\`\`\`typescript
function createThemeStore() {
  const { subscribe, set, update } = writable<'light' | 'dark'>('light');
  return {
    subscribe,
    toggle: () => update(t => t === 'light' ? 'dark' : 'light')
  };
}
\`\`\`

## Context API

For passing data down the component tree without stores: \`setContext()\` and \`getContext()\`.

## When to Use What: Decision Tree

1. **Is the data only used by a parent and its children?** → Use **props** (or callback props for events).
2. **Is the data needed by many unrelated components** (e.g. header, sidebar, main content all need theme)? → Use a **store**.
3. **Is the data specific to a subtree** (e.g. all components inside a "Settings" layout need locale)? → Use **Context** (\`setContext\` / \`getContext\`).

| Tool | Use when |
|------|----------|
| Props | Parent → child, one or two levels |
| Stores | Global or widely shared (theme, user, notifications) |
| Context | Data for a specific branch of the tree (e.g. form context) |

## Hands-On

Create a \`theme\` store and a \`notifications\` store. Use both in your watchlist and layout components.
`;export{e as default};
