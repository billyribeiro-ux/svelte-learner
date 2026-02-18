const n=`---
title: Async JavaScript
module: 3
order: 7
concepts:
  - Promises and .then / .catch
  - async/await
  - fetch for HTTP requests
  - try/catch for error handling
---

## Key Concepts

- **Promises** — Represent future values; can succeed or fail
- **async/await** — Cleaner syntax for asynchronous code
- **fetch** — Browser API for HTTP requests
- **try/catch** — Catch and handle errors

## Why Async Matters for Trading Apps

Stock quotes, order placement, portfolio data—all come from APIs. Requests take time. JavaScript doesn't block; it uses Promises and async/await to handle the delay.

## Promises: .then and .catch

A Promise represents work that will finish later:

\`\`\`javascript
const promise = fetch("https://api.example.com/quote/AAPL");

promise
  .then((response) => response.json())
  .then((data) => console.log(data))
  .catch((err) => console.error("Failed:", err));
\`\`\`

## async/await — Cleaner Async Code

\`async\` makes a function return a Promise. \`await\` pauses until the Promise resolves:

\`\`\`javascript
async function getQuote(symbol) {
  const response = await fetch(\`https://api.example.com/quote/\${symbol}\`);
  const data = await response.json();
  return data;
}

getQuote("AAPL").then((data) => console.log(data));
\`\`\`

## fetch — HTTP Requests

\`\`\`javascript
// GET request
const response = await fetch("https://api.example.com/quotes/AAPL");
const data = await response.json();

// Check status
if (!response.ok) {
  throw new Error(\`HTTP \${response.status}\`);
}

// POST with JSON body
const res = await fetch("https://api.example.com/orders", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ ticker: "AAPL", quantity: 10 }),
});
\`\`\`

## try/catch — Error Handling

Wrap async code in try/catch to handle failures:

\`\`\`javascript
async function fetchQuote(symbol) {
  try {
    const response = await fetch(\`https://api.example.com/quote/\${symbol}\`);
    if (!response.ok) throw new Error(\`HTTP \${response.status}\`);
    const data = await response.json();
    return data;
  } catch (err) {
    console.error("Fetch failed:", err.message);
    return null;
  }
}
\`\`\`

## Hands-On: Fetch Mock Quote

Create \`quote-fetcher.js\`. Since we don't have a real API, use a mock or a free API like [Alpha Vantage](https://www.alphavantage.co/) (requires API key). For learning, use a local delay:

\`\`\`javascript
// Mock: simulates network delay
function mockFetchQuote(symbol) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        symbol,
        price: 175.5 + Math.random() * 10,
        change: (Math.random() - 0.5) * 5,
      });
    }, 500);
  });
}

async function displayQuote(symbol) {
  try {
    const quote = await mockFetchQuote(symbol);
    console.log(\`\${quote.symbol}: $\${quote.price.toFixed(2)} (\${quote.change >= 0 ? "+" : ""}\${quote.change.toFixed(2)})\`);
    return quote;
  } catch (err) {
    console.error("Error:", err);
    return null;
  }
}

displayQuote("AAPL");
displayQuote("MSFT");
\`\`\`

For real stock APIs (Alpha Vantage, IEX Cloud, etc.), you'll need an API key. The mock above works without any setup—run in the browser console or add a \`<script src="quote-fetcher.js"><\/script>\` tag.

## Git Checkpoint

\`\`\`bash
git add quote-fetcher.js
git commit -m "Add async: Promises, async/await, fetch, try/catch"
\`\`\`

---

**Next up:** Modern JavaScript—ES modules, import/export, destructuring.
`;export{n as default};
