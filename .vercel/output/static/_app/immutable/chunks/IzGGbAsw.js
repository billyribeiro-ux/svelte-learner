const n=`---
title: Selectors and Specificity
---

## Combinators

Combinators select elements based on relationships:

| Combinator | Syntax | Meaning |
|------------|--------|---------|
| Descendant | \`nav a\` | Any \`a\` inside \`nav\` (any level) |
| Child | \`nav > a\` | Direct child \`a\` of \`nav\` |
| Adjacent sibling | \`h2 + p\` | First \`p\` immediately after \`h2\` |
| General sibling | \`h2 ~ p\` | Any \`p\` after \`h2\` (same parent) |

\`\`\`css
nav a { color: #1a73e8; }
.ticker-card > .ticker { font-weight: 700; }
h2 + .price { margin-top: 0; }
\`\`\`

## Pseudo-classes

Pseudo-classes target elements in a certain state:

| Pseudo-class | When it applies |
|--------------|-----------------|
| \`:hover\` | Mouse over element |
| \`:focus\` | Element has focus (keyboard/tab) |
| \`:first-child\` | First child of parent |
| \`:last-child\` | Last child of parent |
| \`:nth-child(n)\` | Nth child (e.g. \`2\`, \`odd\`, \`2n+1\`) |
| \`:not(selector)\` | Elements that don't match |

\`\`\`css
a:hover { text-decoration: underline; }
button:focus { outline: 2px solid #1a73e8; }
.ticker-card:first-child { margin-top: 0; }
.ticker-card:nth-child(odd) { background-color: #f8f9fa; }
nav a:not(.active) { color: #666; }
\`\`\`

For a trading site: use \`:hover\` on clickable rows, \`:focus\` for keyboard users.

## Specificity

When multiple rules target the same element, the most **specific** one wins:

1. Inline styles (\`style="..."\`) — highest
2. ID selectors (\`#id\`)
3. Classes, pseudo-classes, attributes (\`.class\`, \`:hover\`, \`[type="text"]\`)
4. Elements, pseudo-elements (\`p\`, \`::before\`)

\`\`\`css
p { color: black; }           /* 0,0,1 */
.ticker { color: blue; }      /* 0,1,0 — wins over p */
#main .ticker { color: red; } /* 1,1,0 — wins */
\`\`\`

**Tip:** Avoid IDs for styling. Use classes and keep specificity low.

## CSS Custom Properties (Variables)

Variables let you define values once and reuse them:

\`\`\`css
:root {
  --color-primary: #1a73e8;
  --color-gain: #198754;
  --color-loss: #dc3545;
  --spacing-unit: 0.5rem;
  --font-mono: 'JetBrains Mono', monospace;
}

a { color: var(--color-primary); }
.gain { color: var(--color-gain); }
.ticker { font-family: var(--font-mono); }
.card { padding: calc(var(--spacing-unit) * 2); }
\`\`\`

Use \`var(--name)\` and optional fallback: \`var(--color, #000)\`.

## BEM in Practice

Apply BEM to your trading cards for clear, collision-free class names:

\`\`\`css
.ticker-card { /* block */ }
.ticker-card__symbol { /* element */ }
.ticker-card__price { /* element */ }
.ticker-card--gain { /* modifier */ }
.ticker-card--loss { /* modifier */ }
\`\`\`

This keeps specificity predictable and makes your HTML self-documenting.

## Try It: BEM Trading Card

Create \`demo-bem.html\` and \`demo-bem.css\` in your workspace. Open the HTML in your browser to see a styled gain and loss card:

\`\`\`html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>BEM Demo</title>
  <link rel="stylesheet" href="demo-bem.css" />
</head>
<body>
  <article class="ticker-card ticker-card--gain">
    <span class="ticker-card__symbol">AAPL</span>
    <span class="ticker-card__price">$185.50</span>
    <span class="ticker-card__change ticker-card__change--positive">+2.5%</span>
  </article>
  <article class="ticker-card ticker-card--loss">
    <span class="ticker-card__symbol">MSFT</span>
    <span class="ticker-card__price">$398.20</span>
    <span class="ticker-card__change ticker-card__change--negative">-1.2%</span>
  </article>
</body>
</html>
\`\`\`

\`\`\`css
/* demo-bem.css */
.ticker-card {
  padding: 1rem;
  border-radius: 8px;
  border: 1px solid #e0e0e0;
  margin-bottom: 1rem;
}
.ticker-card__symbol { font-family: monospace; font-weight: 700; }
.ticker-card__price { font-size: 1.25rem; }
.ticker-card__change--positive { color: #198754; }
.ticker-card__change--negative { color: #dc3545; }
.ticker-card--gain { border-left: 4px solid #198754; }
.ticker-card--loss { border-left: 4px solid #dc3545; }
\`\`\`

## Hands-On: Theme Variables and Better Selectors

1. Add variables to the top of \`styles.css\`:

\`\`\`css
:root {
  --color-primary: #1a73e8;
  --color-gain: #198754;
  --color-loss: #dc3545;
  --border-color: #e0e0e0;
  --radius: 8px;
}
\`\`\`

2. Replace hardcoded colors with variables:

\`\`\`css
.ticker-card { border-color: var(--border-color); border-radius: var(--radius); }
.gain { color: var(--color-gain); }
.loss { color: var(--color-loss); }
\`\`\`

3. Add alternating row styles and hover:

\`\`\`css
.ticker-card:nth-child(odd) { background-color: #f8f9fa; }
.ticker-card:hover { border-color: var(--color-primary); }
nav a:hover { color: var(--color-primary); }
\`\`\`

4. Use \`:focus-visible\` for keyboard focus (better than \`:focus\` for mouse users):

\`\`\`css
a:focus-visible { outline: 2px solid var(--color-primary); outline-offset: 2px; }
\`\`\`

## Git Checkpoint

\`\`\`bash
git add styles.css
git commit -m "Add CSS variables, combinators, pseudo-classes"
\`\`\`

---

**Next up:** Flexbox—flexible layouts made easy.
`;export{n as default};
