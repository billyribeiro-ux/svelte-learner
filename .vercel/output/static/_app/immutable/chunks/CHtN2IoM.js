const n=`---
title: Arrays
module: 3
order: 4
concepts:
  - Array creation and indexing
  - map, filter, reduce
  - find and findIndex
  - sort
  - spread operator
---

## Key Concepts

- **Arrays** — Ordered lists of values; access by index
- **map** — Transform each element into something new
- **filter** — Keep only elements that match a condition
- **reduce** — Combine all elements into a single value
- **find/findIndex** — Get first matching element
- **sort** — Reorder elements (mutates the array)
- **Spread** — Copy or merge arrays with \`[...arr]\`

## Why Arrays Matter for Trading Apps

Watchlists, trade history, portfolio positions, price history—all are arrays. You'll constantly map over tickers, filter by date, and reduce to totals.

## Creating and Accessing Arrays

\`\`\`javascript
const tickers = ["AAPL", "MSFT", "GOOGL"];
const prices = [175.5, 415, 142.88];

console.log(tickers[0]);   // "AAPL"
console.log(tickers.length);  // 3

// Add/remove
tickers.push("AMZN");   // add to end
tickers.pop();          // remove from end
\`\`\`

## map — Transform Each Element

Creates a new array by applying a function to each element:

\`\`\`javascript
const tickers = ["AAPL", "MSFT", "GOOGL"];
const upper = tickers.map((t) => t.toUpperCase());

const prices = [175.5, 415, 142.88];
const formatted = prices.map((p) => "$" + p.toFixed(2));
// ["$175.50", "$415.00", "$142.88"]
\`\`\`

## filter — Keep Matching Elements

Returns elements where the callback returns true:

\`\`\`javascript
const positions = [
  { symbol: "AAPL", value: 1750 },
  { symbol: "MSFT", value: 415 },
  { symbol: "GOOGL", value: 1428 },
];

const over1000 = positions.filter((p) => p.value > 1000);
// [{ symbol: "AAPL", ... }, { symbol: "GOOGL", ... }]
\`\`\`

## reduce — Combine to One Value

Accumulate a result from the whole array:

\`\`\`javascript
const positions = [
  { symbol: "AAPL", value: 1750 },
  { symbol: "MSFT", value: 415 },
];

const totalValue = positions.reduce((sum, p) => sum + p.value, 0);
// 2165
\`\`\`

## find and findIndex

Get the first element that matches:

\`\`\`javascript
const watchlist = [
  { symbol: "AAPL", price: 175.5 },
  { symbol: "MSFT", price: 415 },
];

const aapl = watchlist.find((p) => p.symbol === "AAPL");
const idx = watchlist.findIndex((p) => p.symbol === "MSFT");
\`\`\`

## sort — Reorder (Mutates!)

Sort modifies the original array. Use a compare function for numbers:

\`\`\`javascript
const prices = [142, 415, 175, 99];
prices.sort((a, b) => a - b);  // Ascending: [99, 142, 175, 415]
prices.sort((a, b) => b - a);  // Descending

// Sort objects
const positions = [
  { symbol: "AAPL", value: 1750 },
  { symbol: "MSFT", value: 415 },
];
positions.sort((a, b) => b.value - a.value);  // Highest first
\`\`\`

## Spread Operator

Copy an array or merge arrays:

\`\`\`javascript
const watchlist = ["AAPL", "MSFT"];
const copy = [...watchlist];  // New array, same contents

const more = [...watchlist, "GOOGL", "AMZN"];
\`\`\`

## Hands-On: Watchlist Analytics

Add to \`script.js\`:

\`\`\`javascript
const positions = [
  { symbol: "AAPL", price: 175.5, quantity: 10 },
  { symbol: "MSFT", price: 415, quantity: 5 },
  { symbol: "GOOGL", price: 142.88, quantity: 8 },
];

// Total portfolio value
const total = positions.reduce((sum, p) => sum + p.price * p.quantity, 0);

// Positions over $1000
const large = positions.filter((p) => p.price * p.quantity > 1000);

// Top 2 by value (don't mutate original — use slice + sort)
const top2 = [...positions]
  .sort((a, b) => b.price * b.quantity - a.price * a.quantity)
  .slice(0, 2);

console.log("Total:", total);
console.log("Large positions:", large);
console.log("Top 2:", top2);
\`\`\`

## Git Checkpoint

\`\`\`bash
git add script.js
git commit -m "Add array methods: map, filter, reduce, find, sort, spread"
\`\`\`

---

**Next up:** Objects—properties, methods, destructuring, and JSON.
`;export{n as default};
