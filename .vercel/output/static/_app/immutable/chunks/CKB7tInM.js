const n=`---
title: Objects
module: 3
order: 5
concepts:
  - Object literals and properties
  - Dot and bracket notation
  - Methods (functions as properties)
  - Destructuring
  - JSON.parse and JSON.stringify
---

## Key Concepts

- **Objects** — Key-value pairs for grouping related data
- **Properties** — Access with \`obj.key\` or \`obj["key"]\`
- **Methods** — Functions stored as properties
- **Destructuring** — Unpack properties into variables
- **JSON** — Text format for sending/receiving object data

## Why Objects Matter for Trading Apps

A stock quote, a trade order, a portfolio position—each is an object with properties like \`symbol\`, \`price\`, \`quantity\`. APIs return JSON, which you parse into objects.

## Object Literals

\`\`\`javascript
const position = {
  symbol: "AAPL",
  price: 175.5,
  quantity: 10,
};

const order = {
  ticker: "MSFT",
  type: "limit",
  quantity: 5,
  limitPrice: 410,
};
\`\`\`

## Dot vs Bracket Notation

\`\`\`javascript
const position = { symbol: "AAPL", price: 175.5 };

position.symbol;      // "AAPL"
position["price"];    // 175.5

// Bracket notation for dynamic keys
const key = "symbol";
position[key];        // "AAPL"
\`\`\`

## Adding and Updating Properties

\`\`\`javascript
const quote = { symbol: "GOOGL", price: 142 };

quote.change = 2.5;           // add
quote.price = 144.5;          // update
delete quote.change;         // remove
\`\`\`

## Methods — Functions as Properties

\`\`\`javascript
const position = {
  symbol: "AAPL",
  price: 175.5,
  quantity: 10,
  getValue() {
    return this.price * this.quantity;
  },
};

console.log(position.getValue());  // 1755
\`\`\`

## Destructuring

Unpack properties into variables:

\`\`\`javascript
const position = { symbol: "AAPL", price: 175.5, quantity: 10 };

const { symbol, price } = position;
// symbol = "AAPL", price = 175.5

// Rename
const { symbol: ticker, quantity: qty } = position;

// Default value
const { notes = "No notes" } = position;
\`\`\`

## Nested Destructuring

\`\`\`javascript
const response = {
  data: { symbol: "AAPL", quote: { price: 175.5 } },
};
const { data: { symbol, quote: { price } } } = response;
\`\`\`

## JSON — Parse and Stringify

APIs send JSON (a string). You parse it to get objects; stringify objects to send data:

\`\`\`javascript
const position = { symbol: "AAPL", price: 175.5, quantity: 10 };

const json = JSON.stringify(position);
// '{"symbol":"AAPL","price":175.5,"quantity":10}'

const parsed = JSON.parse(json);
// { symbol: "AAPL", price: 175.5, quantity: 10 }
\`\`\`

## Hands-On: Trade and Quote Objects

Add to \`script.js\`:

\`\`\`javascript
const quote = {
  symbol: "AAPL",
  price: 175.5,
  change: 2.25,
  changePercent: 1.3,
  format() {
    return \`\${this.symbol}: $\${this.price.toFixed(2)} (\${this.changePercent}%)\`;
  },
};

const trade = {
  ticker: "MSFT",
  type: "buy",
  quantity: 10,
  price: 415,
  timestamp: new Date().toISOString(),
};

// Destructure for logging
const { ticker, type, quantity, price } = trade;
console.log(\`\${type.toUpperCase()}: \${quantity} \${ticker} @ $\${price}\`);

console.log(quote.format());

// Simulate API response
const apiResponse = JSON.stringify({ quotes: [quote, { symbol: "MSFT", price: 415 }] });
const data = JSON.parse(apiResponse);
console.log(data.quotes);
\`\`\`

## Git Checkpoint

\`\`\`bash
git add script.js
git commit -m "Add objects: properties, methods, destructuring, JSON"
\`\`\`

---

**Next up:** The DOM—querySelector, addEventListener, innerHTML, classList.
`;export{n as default};
