const n=`---
title: API Routes
module: 6
order: 5
concepts:
  - +server.ts for API endpoints
  - GET and POST handlers
  - json() helper
  - request.json() for POST body
---

## Key Concepts

- **+server.ts** — Defines an API endpoint (GET, POST, etc.)
- **GET / POST** — Export functions matching HTTP methods
- **json()** — Return JSON responses with correct headers
- **request.json()** — Parse JSON body from POST/PUT requests

## Why API Routes for Trading Indicators

An indicators site may need endpoints for external tools, mobile apps, or internal data fetching. Examples: \`/api/indicators/rsi\`, \`/api/quotes/AAPL\`, or \`/api/watchlist\`. SvelteKit API routes give you full control over the response.

## +server.ts

A file named \`+server.ts\` in \`routes/\` creates an endpoint. The filename and folder path define the URL:

\`\`\`
src/routes/
├── api/
│   ├── indicators/
│   │   └── [slug]/
│   │       └── +server.ts   → GET/POST /api/indicators/:slug
│   └── quotes/
│       └── +server.ts       → GET /api/quotes
\`\`\`

## GET Handler

Export a function named after the HTTP method:

\`\`\`typescript
// src/routes/api/indicators/[slug]/+server.ts
import { json } from "@sveltejs/kit";

const INDICATOR_DATA: Record<string, { name: string; values: number[] }> = {
  rsi: { name: "RSI", values: [65, 58, 72] },
  macd: { name: "MACD", values: [0.5, -0.2, 0.8] },
};

export async function GET({ params, url }) {
  const slug = params.slug?.toLowerCase() ?? "";
  const period = url.searchParams.get("period") ?? "daily";

  if (!(slug in INDICATOR_DATA)) {
    return json({ error: "Unknown indicator" }, { status: 404 });
  }

  const data = INDICATOR_DATA[slug];
  return json({
    slug,
    ...data,
    period,
  });
}
\`\`\`

\`json()\` sets \`Content-Type: application/json\` and serializes the object.

## POST Handler

Handle POST requests and read the body with \`request.json()\`:

\`\`\`typescript
// src/routes/api/watchlist/+server.ts
import { json } from "@sveltejs/kit";

const watchlist: string[] = [];

export async function POST({ request }) {
  const body = await request.json();

  const symbol = body.symbol?.toString().toUpperCase();
  if (!symbol || symbol.length > 5) {
    return json({ error: "Invalid symbol" }, { status: 400 });
  }

  if (watchlist.includes(symbol)) {
    return json({ error: \`\${symbol} already in watchlist\` }, { status: 409 });
  }

  watchlist.push(symbol);
  return json({ success: true, symbol, watchlist });
}

export async function GET() {
  return json({ watchlist });
}
\`\`\`

## json() Helper

\`json()\` from \`@sveltejs/kit\` creates a \`Response\` with JSON body and correct headers:

\`\`\`typescript
import { json } from "@sveltejs/kit";

// Success
return json({ indicators: ["RSI", "MACD"] });

// With status
return json({ error: "Not found" }, { status: 404 });

// With headers
return json(data, {
  status: 200,
  headers: {
    "Cache-Control": "max-age=60",
  },
});
\`\`\`

## request.json()

For POST/PUT/PATCH, parse the body as JSON:

\`\`\`typescript
export async function POST({ request }) {
  if (request.headers.get("Content-Type") !== "application/json") {
    return json({ error: "Content-Type must be application/json" }, { status: 415 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Invalid JSON" }, { status: 400 });
  }

  const { symbol, period } = body;
  // ...
}
\`\`\`

## Concepts Recap

- **+server.ts** — API endpoint; file path = URL path
- **GET / POST** — Export functions for each method
- **json()** — Return JSON with correct headers
- **request.json()** — Parse JSON body from request

## Hands-On: Indicators API

1. Create \`src/routes/api/indicators/[slug]/+server.ts\`:

\`\`\`typescript
import { json } from "@sveltejs/kit";

const INDICATORS: Record<string, { name: string; description: string }> = {
  rsi: { name: "RSI", description: "Relative Strength Index (0–100)" },
  macd: { name: "MACD", description: "Moving Average Convergence Divergence" },
  bollinger: { name: "Bollinger Bands", description: "Volatility bands" },
};

export async function GET({ params, url }) {
  const slug = params.slug?.toLowerCase() ?? "";
  const period = url.searchParams.get("period") ?? "daily";

  if (!(slug in INDICATORS)) {
    return json({ error: \`Unknown indicator: \${params.slug}\` }, { status: 404 });
  }

  return json({
    ...INDICATORS[slug],
    slug,
    period,
  });
}
\`\`\`

2. Create \`src/routes/api/quotes/+server.ts\` for a simple quote endpoint:

\`\`\`typescript
import { json } from "@sveltejs/kit";

export async function GET({ url }) {
  const symbol = url.searchParams.get("symbol") ?? "AAPL";
  // Mock quote; in production, call external API
  const quote = {
    symbol: symbol.toUpperCase(),
    price: 185.32 + Math.random() * 5,
    change: (Math.random() - 0.5) * 2,
  };
  return json(quote);
}
\`\`\`

3. Fetch from a page or load function:

\`\`\`typescript
const res = await fetch("/api/indicators/rsi?period=weekly");
const data = await res.json();
\`\`\`

4. Test with \`curl\` or visit \`/api/indicators/rsi\` and \`/api/quotes?symbol=MSFT\`.

## Git Checkpoint

\`\`\`bash
git add src/routes/api
git commit -m "Add API routes: +server.ts, GET/POST, json(), request.json()"
\`\`\`

---

**Next up:** Error handling—+error.svelte, $page.error, and loading states.
`;export{n as default};
