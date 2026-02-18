const n=`---
title: Generics and Utility Types
---

## Generic Functions

Generics let you write reusable code that works with different types while keeping type safety.

\`\`\`typescript
// Without generics: lose type info
function first(arr: any[]): any {
  return arr[0];
}

// With generics: T is inferred
function first<T>(arr: T[]): T {
  return arr[0];
}

const symbol = first(["AAPL", "MSFT", "GOOGL"]);  // inferred: string
const price = first([185.32, 412.50]);             // inferred: number
\`\`\`

\`<T>\` is a type parameter. The caller doesn't have to pass it—TypeScript infers it from the argument.

## Generic with Constraints

Constrain \`T\` so the function only accepts types with certain properties:

\`\`\`typescript
interface HasValue {
  value: number;
}

function sumValues<T extends HasValue>(items: T[]): number {
  return items.reduce((acc, item) => acc + item.value, 0);
}

const positions = [
  { symbol: "AAPL", value: 1850 },
  { symbol: "MSFT", value: 2060 }
];
sumValues(positions);  // 3910
\`\`\`

## Partial

\`Partial<T>\` makes all properties of \`T\` optional. Useful for update functions or form defaults:

\`\`\`typescript
interface Position {
  symbol: string;
  shares: number;
  avgPrice: number;
}

function updatePosition(existing: Position, updates: Partial<Position>): Position {
  return { ...existing, ...updates };
}

// Can pass only changed fields
updatePosition(pos, { shares: 20 });
updatePosition(pos, { avgPrice: 180 });
\`\`\`

## Pick

\`Pick<T, K>\` creates a type with only the specified keys from \`T\`:

\`\`\`typescript
interface Trade {
  symbol: string;
  quantity: number;
  side: "buy" | "sell";
  limitPrice?: number;
  createdAt: Date;
}

type TradeSummary = Pick<Trade, "symbol" | "quantity" | "side">;
// { symbol: string; quantity: number; side: "buy" | "sell" }
\`\`\`

Good for API responses that return a subset of fields (e.g., a list view vs. detail view).

## Omit

\`Omit<T, K>\` creates a type with all properties of \`T\` except those in \`K\`:

\`\`\`typescript
type TradeWithoutTimestamp = Omit<Trade, "createdAt">;
// { symbol: string; quantity: number; side: "buy" | "sell"; limitPrice?: number }
\`\`\`

Use when you want "everything except X"—e.g., creating a new trade without an auto-generated id.

## Record

\`Record<K, V>\` builds an object type with keys of type \`K\` and values of type \`V\`:

\`\`\`typescript
type TickerPrices = Record<string, number>;
// { [key: string]: number }

const prices: TickerPrices = {
  AAPL: 185.32,
  MSFT: 412.50,
  GOOGL: 178.20
};
\`\`\`

With a union of literals, you get a fixed set of keys:

\`\`\`typescript
type WatchlistSymbols = "AAPL" | "MSFT" | "GOOGL";
type WatchlistPrices = Record<WatchlistSymbols, number>;
// Must have all three keys
const wp: WatchlistPrices = {
  AAPL: 185,
  MSFT: 412,
  GOOGL: 178
};
\`\`\`

## Concepts Recap

- **Generics** — Reusable, type-safe functions and types with \`<T>\`
- **Partial&lt;T&gt;** — All properties optional
- **Pick&lt;T, K&gt;** — Subset of properties
- **Omit&lt;T, K&gt;** — All properties except K
- **Record&lt;K, V&gt;** — Object with key type K and value type V

## Hands-On: Generic Portfolio Helpers

Create \`src/lib/portfolio-generics.ts\`:

\`\`\`typescript
// portfolio-generics.ts

export interface Position {
  symbol: string;
  shares: number;
  avgPrice: number;
}

// Generic: group array by key
export function groupBy<K extends string>(
  items: Record<string, unknown>[],
  key: K
): Record<string, Record<string, unknown>[]> {
  return items.reduce((acc, item) => {
    const k = String(item[key] ?? "");
    if (!acc[k]) acc[k] = [];
    acc[k].push(item);
    return acc;
  }, {} as Record<string, Record<string, unknown>[]>);
}

// Pick for list view
export type PositionSummary = Pick<Position, "symbol" | "shares">;

// Partial for updates
export function mergePosition(
  existing: Position,
  updates: Partial<Position>
): Position {
  return { ...existing, ...updates };
}

// Record for price lookup
export type PriceMap = Record<string, number>;

export function getPositionValue(
  pos: Position,
  prices: PriceMap
): number {
  const price = prices[pos.symbol];
  return price !== undefined ? pos.shares * price : pos.shares * pos.avgPrice;
}
\`\`\`

Use in a component:

\`\`\`svelte
<script lang="ts">
  import { mergePosition, getPositionValue } from "$lib/portfolio-generics";
  import type { Position, PriceMap } from "$lib/portfolio-generics";

  const pos: Position = { symbol: "AAPL", shares: 10, avgPrice: 175 };
  const prices: PriceMap = { AAPL: 185, MSFT: 412 };

  const updated = mergePosition(pos, { shares: 15 });
  const currentValue = getPositionValue(updated, prices);
<\/script>

<p>{updated.symbol}: {updated.shares} shares, value \${currentValue.toFixed(2)}</p>
\`\`\`

Try building a \`Record<"AAPL" | "MSFT", number>\` for a fixed watchlist and use it with \`getPositionValue\`.

## Git Checkpoint

\`\`\`bash
git add src/lib/portfolio-generics.ts
git commit -m "Add generic portfolio helpers: Partial, Pick, Record"
\`\`\`

---

**Module 4 complete!** You've learned TypeScript from basics to generics and utility types. Next: Module 5 will dive deeper into Svelte reactivity and components.
`;export{n as default};
