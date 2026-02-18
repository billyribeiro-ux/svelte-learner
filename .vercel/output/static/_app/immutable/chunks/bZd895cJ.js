const n=`---
title: Basic Types
---

## Primitives

TypeScript uses the same primitive types as JavaScript:

| Type | Description | Example |
|------|-------------|---------|
| \`string\` | Text | \`"AAPL"\`, \`'buy'\` |
| \`number\` | Numbers (ints and floats) | \`42\`, \`185.32\` |
| \`boolean\` | \`true\` / \`false\` | \`true\` |
| \`null\` | Absence of value | \`null\` |
| \`undefined\` | Uninitialized | \`undefined\` |

\`\`\`typescript
let ticker: string = "AAPL";
let price: number = 185.32;
let isMarketOpen: boolean = true;
\`\`\`

## Type Annotations

You add types with a colon after the variable name. Annotations are optional when TypeScript can infer the type.

\`\`\`typescript
// Explicit annotation
let quantity: number = 100;

// Inferrence (quantity is inferred as number)
let quantity = 100;
\`\`\`

## Type Inference

TypeScript infers types from initial values. You often don't need to annotate:

\`\`\`typescript
const symbol = "MSFT";       // inferred: string
const shares = 50;           // inferred: number
const orderType = "limit";   // inferred: string (literal "limit")
\`\`\`

Inference works for return types too—TypeScript infers \`number\` from the implementation:

\`\`\`typescript
function calculateValue(price: number, shares: number) {
  return price * shares;  // inferred return: number
}
\`\`\`

## Union Types

A value can be **one of several types** using \`|\`:

\`\`\`typescript
type OrderSide = "buy" | "sell";
let side: OrderSide = "buy";
side = "sell";   // ok
// side = "hold"; // error

// Useful for API responses that might be null
let latestPrice: number | null = null;
latestPrice = 185.32;
\`\`\`

Unions are handy for status, order types, or optional data:

\`\`\`typescript
type OrderStatus = "pending" | "filled" | "cancelled";
type AssetType = "stock" | "etf" | "bond";
\`\`\`

## The \`any\` Type

\`any\` turns off type checking. Anything goes—no errors, but no safety either.

\`\`\`typescript
let data: any = fetchSomeData();
data.symbol;    // no error, even if data has no symbol
data.wrong();   // no error, even if wrong doesn't exist
\`\`\`

**Avoid \`any\` when you can.** Use \`unknown\` for truly unknown data (you must narrow before use), or define proper types. In a trading app, \`any\` can hide bugs like passing a string price into a numeric calculation.

\`\`\`typescript
// Safer: use unknown and narrow
let data: unknown = fetchSomeData();
if (typeof data === "object" && data !== null && "symbol" in data) {
  console.log((data as { symbol: string }).symbol);
}
\`\`\`

## Concepts Recap

- **Primitives** — \`string\`, \`number\`, \`boolean\`, \`null\`, \`undefined\`
- **Annotations** — \`let x: number = 5\`
- **Inference** — TypeScript infers when you don't annotate
- **Unions** — \`A | B\` means "A or B"
- **any** — Bypasses checking; use sparingly

## Hands-On: Type a Portfolio Helper

Create \`src/lib/portfolio-utils.ts\` in your SvelteKit project:

\`\`\`typescript
// portfolio-utils.ts

// Use primitives and unions
type OrderSide = "buy" | "sell";
type OrderStatus = "pending" | "filled" | "cancelled";

function formatTicker(symbol: string): string {
  return symbol.toUpperCase().slice(0, 5);
}

function formatPrice(price: number): string {
  return \`$\${price.toFixed(2)}\`;
}

// Union in action
function getStatusColor(status: OrderStatus): string {
  if (status === "filled") return "green";
  if (status === "cancelled") return "red";
  return "yellow";
}

// Avoid any—use proper types for API data
interface Position {
  symbol: string;
  shares: number;
  avgPrice: number;
}

function calculatePositionValue(position: Position): number {
  return position.shares * position.avgPrice;
}

export { formatTicker, formatPrice, getStatusColor, calculatePositionValue };
export type { OrderSide, OrderStatus, Position };
\`\`\`

Import and use in a Svelte component:

\`\`\`svelte
<script lang="ts">
  import { formatTicker, formatPrice, getStatusColor } from "$lib/portfolio-utils";
  import type { Position } from "$lib/portfolio-utils";

  const pos: Position = { symbol: "aapl", shares: 10, avgPrice: 150 };
<\/script>

<p>{formatTicker(pos.symbol)}: {formatPrice(pos.shares * pos.avgPrice)}</p>
\`\`\`

Run \`pnpm dev\` and verify no type errors. Try changing \`shares\` to a string—TypeScript will complain.

## Git Checkpoint

\`\`\`bash
git add src/lib/portfolio-utils.ts
git commit -m "Add typed portfolio utils: primitives, unions, Position interface"
\`\`\`

---

**Next up:** Interfaces and type aliases—shaping objects with optional and readonly.
`;export{n as default};
