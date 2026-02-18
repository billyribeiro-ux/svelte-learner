const n=`---
title: Styling in Svelte
---

## Scoped Styles

CSS in a \`<style>\` block is **scoped** to that component. Classes don't leak out.

\`\`\`svelte
<style>
  .card { padding: 1rem; border-radius: 8px; }
</style>
<div class="card">...</div>
\`\`\`

## :global() Selector

When you need to style outside your component (e.g., a child from a library):

\`\`\`svelte
<style>
  :global(.external-widget) { font-size: 1rem; }
</style>
\`\`\`

## Dynamic Styles

\`\`\`svelte
<div class:active={isActive} class:error={hasError}>
<div style:color={textColor} style:--custom-prop={value}>
\`\`\`

## CSS Custom Properties as Props

Pass theme values from parent:

\`\`\`svelte
<Card style="--accent: {themeColor}" />
\`\`\`

## BEM in Svelte

Svelte scopes styles to the component—so you don't need BEM to avoid collisions. But the mental model still helps:

| BEM Concept | Svelte Equivalent |
|-------------|-------------------|
| Block | Component (e.g. \`TickerCard.svelte\`) |
| Element | Child element with class (e.g. \`.symbol\`) |
| Modifier | \`class:gain={quote.change > 0}\` |

Use \`class:name={condition}\` for modifiers:

\`\`\`svelte
<span
  class="ticker-card__change"
  class:positive={change > 0}
  class:negative={change < 0}
>
  {change}%
</span>
\`\`\`

## Organizing Styles

- **Global**: Reset, typography, design tokens in \`app.css\`
- **Component-scoped**: Each component's \`<style>\` block
- **Utilities**: Consider a minimal utility layer (e.g., \`cn()\` for conditional classes)

## Hands-On

Build a design system: global CSS variables for colors and spacing, component-scoped styles for your trading site UI, dynamic theming via CSS custom properties.
`;export{n as default};
