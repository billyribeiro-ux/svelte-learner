const e=`---
title: Modern JavaScript
module: 3
order: 8
concepts:
  - ES modules (import/export)
  - Named and default exports
  - Destructuring in imports
  - Module scope
---

## Key Concepts

- **ES modules** — Split code into files; import what you need
- **export** — Expose functions, objects, or values from a file
- **import** — Bring in exports from other files
- **Destructuring** — \`import { fn } from "./utils"\` — unpack what you need

## Why Modules Matter for Svelte

Svelte and SvelteKit use ES modules everywhere. Every \`.svelte\` file can import from others. Learning modules now prepares you for component-based development.

## export — Expose from a File

**Named exports** (multiple per file):

\`\`\`javascript
// utils.js
export const formatPrice = (price) => "$" + price.toFixed(2);
export const formatTicker = (symbol) => symbol.toUpperCase();
export const TAX_RATE = 0.001;
\`\`\`

**Default export** (one per file):

\`\`\`javascript
// orderService.js
export default function createOrder(ticker, quantity) {
  return { ticker, quantity, timestamp: Date.now() };
}
\`\`\`

## import — Bring In Exports

\`\`\`javascript
// Named imports
import { formatPrice, formatTicker } from "./utils.js";
import { formatPrice as fp } from "./utils.js";  // rename

// Default import
import createOrder from "./orderService.js";

// Import everything
import * as utils from "./utils.js";
utils.formatPrice(175.5);
\`\`\`

## Destructuring in Imports

\`\`\`javascript
import { formatPrice, formatTicker, TAX_RATE } from "./utils.js";
\`\`\`

## Module Scope

Variables in a module are **local** unless exported. No global pollution:

\`\`\`javascript
// utils.js
const INTERNAL_CONST = 42;  // not exported — private
export const formatPrice = (price) => "$" + price.toFixed(2);
\`\`\`

## Using ES Modules in the Browser

Add \`type="module"\` to the script tag:

\`\`\`html
<script type="module" src="./main.js"><\/script>
\`\`\`

In \`main.js\`, imports must include the \`.js\` extension (or use a bundler):

\`\`\`javascript
import { formatPrice } from "./utils.js";
\`\`\`

## Hands-On: Modular Watchlist Utils

Create these files in a \`modules\` folder:

**modules/format.js**

\`\`\`javascript
export const formatPrice = (price) => "$" + price.toFixed(2);
export const formatPercent = (pct) => \`\${(pct * 100).toFixed(2)}%\`;
export const formatTicker = (symbol) => symbol.toUpperCase();
\`\`\`

**modules/calculations.js**

\`\`\`javascript
export const calculateTotal = (price, quantity) => price * quantity;
export const calculateChangePercent = (current, previous) =>
  previous === 0 ? 0 : (current - previous) / previous;
\`\`\`

**modules/main.js**

\`\`\`javascript
import { formatPrice, formatTicker } from "./format.js";
import { calculateTotal } from "./calculations.js";

const positions = [
  { symbol: "AAPL", price: 175.5, quantity: 10 },
  { symbol: "MSFT", price: 415, quantity: 5 },
];

positions.forEach((p) => {
  const total = calculateTotal(p.price, p.quantity);
  console.log(\`\${formatTicker(p.symbol)}: \${formatPrice(total)}\`);
});
\`\`\`

Create \`modules-demo.html\`:

\`\`\`html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Module Demo</title>
  </head>
  <body>
    <h1>Open Console</h1>
    <script type="module" src="./modules/main.js"><\/script>
  </body>
</html>
\`\`\`

Serve with a local server (e.g. \`npx serve .\` or VS Code Live Server)—modules require HTTP, not file://.

## Git Checkpoint

\`\`\`bash
git add modules/ modules-demo.html
git commit -m "Add ES modules: import, export, destructuring"
\`\`\`

---

**Module 3 complete!** You now have the JavaScript foundations for Svelte. Next: Module 4—Svelte basics and reactivity.
`;export{e as default};
