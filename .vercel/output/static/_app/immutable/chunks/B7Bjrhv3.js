const n=`---
title: Interfaces and Type Aliases
---

## interface

An \`interface\` defines the shape of an object. Use it for portfolio positions, orders, and API responses.

\`\`\`typescript
interface Position {
  symbol: string;
  shares: number;
  avgPrice: number;
}

const pos: Position = {
  symbol: "AAPL",
  shares: 50,
  avgPrice: 175.20
};
\`\`\`

If you miss a property or use the wrong type, TypeScript errors:

\`\`\`typescript
const bad: Position = {
  symbol: "MSFT",
  shares: "ten"  // error: string is not assignable to number
};
\`\`\`

## type Alias

A \`type\` alias gives a name to any type—primitives, unions, objects, functions. More flexible than \`interface\`.

\`\`\`typescript
// Object shape
type Order = {
  symbol: string;
  quantity: number;
  side: "buy" | "sell";
};

// Union
type AssetType = "stock" | "etf" | "bond";

// Function type
type PriceFormatter = (price: number) => string;
\`\`\`

For object shapes, \`interface\` and \`type\` are often interchangeable. Use \`interface\` for object-blueprint style; use \`type\` for unions and aliases.

## Optional Properties

Add \`?\` for properties that may be missing:

\`\`\`typescript
interface Trade {
  symbol: string;
  quantity: number;
  limitPrice?: number;   // optional—only for limit orders
  notes?: string;
}

const marketOrder: Trade = { symbol: "GOOGL", quantity: 5 };
const limitOrder: Trade = { symbol: "GOOGL", quantity: 5, limitPrice: 140 };
\`\`\`

When using optional props, check before access or use optional chaining:

\`\`\`typescript
if (trade.limitPrice !== undefined) {
  console.log(\`Limit: $\${trade.limitPrice}\`);
}
// or
console.log(trade.limitPrice?.toFixed(2));
\`\`\`

## readonly

Mark properties as \`readonly\` so they can't be changed after creation:

\`\`\`typescript
interface ReadOnlyPosition {
  readonly symbol: string;
  readonly shares: number;
}

const p: ReadOnlyPosition = { symbol: "AAPL", shares: 10 };
// p.shares = 20;  // error: Cannot assign to 'shares' because it is a read-only property
\`\`\`

Useful for immutable config or data coming from an API that shouldn't be mutated.

## Extending Interfaces

Interfaces can extend other interfaces—good for shared fields and specialization:

\`\`\`typescript
interface BaseOrder {
  symbol: string;
  quantity: number;
  side: "buy" | "sell";
}

interface MarketOrder extends BaseOrder {
  orderType: "market";
}

interface LimitOrder extends BaseOrder {
  orderType: "limit";
  limitPrice: number;
}

const order: LimitOrder = {
  symbol: "AAPL",
  quantity: 10,
  side: "buy",
  orderType: "limit",
  limitPrice: 185
};
\`\`\`

## Extending Types

With \`type\`, use intersection \`&\`:

\`\`\`typescript
type BaseOrder = {
  symbol: string;
  quantity: number;
};

type TimestampedOrder = BaseOrder & {
  createdAt: Date;
};
\`\`\`

## Concepts Recap

- **interface** — Object shape; can be extended
- **type** — Alias for any type; unions, intersections
- **optional** — \`?\` for properties that may be absent
- **readonly** — Immutable after creation
- **extends / &** — Reuse and compose types

## Hands-On: Build a Typed Portfolio Model

Create \`src/lib/portfolio-types.ts\`:

\`\`\`typescript
// portfolio-types.ts

export interface Position {
  symbol: string;
  shares: number;
  avgPrice: number;
  readonly createdAt: Date;
}

export interface Trade {
  symbol: string;
  quantity: number;
  side: "buy" | "sell";
  orderType: "market" | "limit";
  limitPrice?: number;
}

export type Portfolio = {
  positions: Position[];
  cashBalance: number;
};

// Optional: computed total value
export function getTotalValue(portfolio: Portfolio): number {
  const positionsValue = portfolio.positions.reduce(
    (sum, p) => sum + p.shares * p.avgPrice,
    0
  );
  return positionsValue + portfolio.cashBalance;
}
\`\`\`

Use in a page or component:

\`\`\`svelte
<script lang="ts">
  import type { Portfolio, Position } from "$lib/portfolio-types";
  import { getTotalValue } from "$lib/portfolio-types";

  const portfolio: Portfolio = {
    positions: [
      { symbol: "AAPL", shares: 10, avgPrice: 175, createdAt: new Date() },
      { symbol: "MSFT", shares: 5, avgPrice: 400, createdAt: new Date() }
    ],
    cashBalance: 5000
  };
<\/script>

<p>Total value: \${getTotalValue(portfolio).toFixed(2)}</p>
\`\`\`

Experiment: try adding a position with \`createdAt\` as a string—TypeScript will reject it. Add a \`Trade\` with only \`symbol\`, \`quantity\`, \`side\`, and \`orderType\` (no \`limitPrice\`) to see optional in action.

## Git Checkpoint

\`\`\`bash
git add src/lib/portfolio-types.ts
git commit -m "Add portfolio types: Position, Trade, Portfolio with optional and readonly"
\`\`\`

---

**Next up:** Generics and utility types—Partial, Pick, Omit, Record.
`;export{n as default};
