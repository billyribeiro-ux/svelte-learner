const n=`---
title: JavaScript Basics
module: 3
order: 1
concepts:
  - Variables (let, const)
  - Primitive types (string, number, boolean)
  - console.log and debugging
  - String concatenation and template literals
  - Basic math with numbers
---

## Key Concepts

- **Variables** — Store values with \`let\` and \`const\`
- **Types** — Strings, numbers, and booleans are the building blocks
- **console.log** — Your window into what the code is doing
- **Strings** — Text in quotes; use template literals for dynamic content
- **Numbers** — Math operations for prices, quantities, and calculations

## Why JavaScript Matters for Trading Apps

Every trading dashboard, portfolio tracker, and chart uses JavaScript. It runs in the browser and powers the interactivity: updating prices, validating forms, and fetching data from APIs.

## Variables: let and const

Variables hold values. Use **const** when the value won't change; use **let** when it might.

\`\`\`javascript
const TICKER = "AAPL";
let sharePrice = 175.50;
let quantity = 10;

// TICKER = "MSFT";  // Error! const can't be reassigned
sharePrice = 176.25;  // OK — let can be reassigned
\`\`\`

## Primitive Types

| Type | Example | Use Case |
|------|---------|----------|
| \`string\` | \`"AAPL"\`, \`'buy'\` | Ticker symbols, labels, messages |
| \`number\` | \`175.5\`, \`100\` | Prices, quantities, percentages |
| \`boolean\` | \`true\`, \`false\` | Is market open? Did order succeed? |
| \`undefined\` | (no value) | Variable exists but has no value yet |

\`\`\`javascript
const symbol = "MSFT";
const price = 415.32;
const isMarketOpen = true;
let pendingOrder;  // undefined by default
\`\`\`

## console.log: Your Debugging Friend

Open the browser DevTools (F12 or Cmd+Option+I), go to the Console tab, and run:

\`\`\`javascript
console.log("Hello, Svelte!");
console.log("Symbol:", "AAPL", "Price:", 175.50);
console.log(2 + 2);  // 4
\`\`\`

Use \`console.log\` to inspect variables, verify calculations, and trace execution flow.

## Strings: Quotes and Template Literals

Strings are text in single or double quotes. **Template literals** (backticks) let you embed variables:

\`\`\`javascript
const ticker = "GOOGL";
const price = 142.88;

// Old way: concatenation
const msg1 = "Price of " + ticker + " is $" + price;

// Template literal (preferred)
const msg2 = \`Price of \${ticker} is $\${price}\`;
console.log(msg2);  // "Price of GOOGL is $142.88"
\`\`\`

## Numbers: Arithmetic and Precision

\`\`\`javascript
const price = 99.99;
const shares = 10;
const total = price * shares;  // 999.9

const avgPrice = (175 + 180 + 178) / 3;  // 177.666...
const rounded = Math.round(avgPrice);     // 178
const percent = (0.05 * 100).toFixed(1);  // "5.0" (string)
\`\`\`

Be careful with floating-point: \`0.1 + 0.2\` is not exactly \`0.3\`. For money, use integers (cents) or a decimal library in production.

## Hands-On: Stock Calculator Script

Create \`script.js\` and add:

\`\`\`javascript
const ticker = "AAPL";
const price = 175.50;
const quantity = 25;

const total = price * quantity;
console.log(\`Buying \${quantity} shares of \${ticker} at $\${price} = $\${total}\`);
\`\`\`

Add this to an HTML file:

\`\`\`html
<script src="script.js"><\/script>
\`\`\`

Open the page, open DevTools Console (F12), and verify the output.

## Git Checkpoint

\`\`\`bash
git add script.js
git commit -m "Add JavaScript basics: variables, strings, numbers, console.log"
\`\`\`

---

**Next up:** Control flow—if/else, comparisons, and logical operators.
`;export{n as default};
