const n=`---
title: Loading Data
module: 6
order: 3
concepts:
  - load function (+page.ts, +page.server.ts)
  - params and url
  - fetch in load
  - error and redirect
---

## Key Concepts

- **load function** — Runs before a page renders; fetches data server-side or client-side
- **params** — Dynamic route parameters (e.g. \`[slug]\`)
- **url** — Request URL (pathname, searchParams)
- **fetch** — Use SvelteKit's enhanced \`fetch\` for credentials and SSR
- **error()** — Throw to show error page
- **redirect()** — Redirect to another route

## Why Loading Data Matters for Trading Indicators

Indicators pages need data before render: RSI values, MACD history, watchlist symbols. Loading in \`+page.ts\` or \`+page.server.ts\` ensures data is ready when the page appears—no flash of empty content or loading spinners if you prefer.

## The load Function

Place in \`+page.ts\` (runs everywhere) or \`+page.server.ts\` (runs only on server). Return an object; it becomes the \`data\` prop in \`+page.svelte\`.

\`\`\`typescript
// src/routes/indicators/[slug]/+page.ts
export async function load({ params, url, fetch }) {
  const slug = params.slug;
  const period = url.searchParams.get("period") ?? "daily";

  const res = await fetch(\`/api/indicators/\${slug}?period=\${period}\`);
  if (!res.ok) {
    throw error(res.status, \`Failed to load \${slug}\`);
  }

  const indicator = await res.json();
  return {
    slug,
    period,
    indicator,
  };
}
\`\`\`

## params

Dynamic route segments are available as \`params\`:

\`\`\`
/indicators/rsi  → params.slug === "rsi"
/indicators/macd → params.slug === "macd"
\`\`\`

\`\`\`typescript
export async function load({ params }) {
  const slug = params.slug;
  if (!slug) throw error(400, "Missing slug");
  return { slug };
}
\`\`\`

## url

Access the request URL for query params, pathname, or hash:

\`\`\`typescript
export async function load({ url }) {
  const period = url.searchParams.get("period") ?? "daily";
  const symbol = url.searchParams.get("symbol");
  const pathname = url.pathname;  // e.g. "/indicators/rsi"

  return {
    period,
    symbol: symbol ?? "AAPL",
    pathname,
  };
}
\`\`\`

## fetch

SvelteKit enhances the native \`fetch\` in load functions:

- **SSR**: Works on the server without CORS issues for same-origin requests
- **Credentials**: Cookies sent automatically to your own API
- **Caching**: Same request can be deduplicated

\`\`\`typescript
export async function load({ fetch }) {
  // Calls your own /api/indicators endpoint
  const res = await fetch("/api/indicators/rsi?period=weekly");
  const data = await res.json();
  return { indicator: data };
}
\`\`\`

For external APIs, use the same \`fetch\`—it works. Pass full URLs:

\`\`\`typescript
const res = await fetch("https://api.example.com/quote/AAPL");
\`\`\`

## error()

Throw \`error()\` from \`@sveltejs/kit\` to trigger the error page:

\`\`\`typescript
import { error } from "@sveltejs/kit";

export async function load({ params }) {
  const indicator = await getIndicator(params.slug);
  if (!indicator) {
    throw error(404, \`Indicator "\${params.slug}" not found\`);
  }
  return { indicator };
}
\`\`\`

The first argument is the HTTP status (404, 500, etc.); the second is an optional message.

## redirect()

Redirect to another route when load runs:

\`\`\`typescript
import { redirect } from "@sveltejs/kit";

export async function load({ url, cookies }) {
  const session = cookies.get("session");
  if (!session) {
    throw redirect(302, "/login?from=" + encodeURIComponent(url.pathname));
  }
  return {};
}
\`\`\`

Use \`302\` for temporary redirects, \`307\` to preserve the request method (e.g. POST → POST).

## +page.ts vs +page.server.ts

| File             | Runs on   | Access to |
|------------------|-----------|-----------|
| \`+page.ts\`       | Server + client | \`params\`, \`url\`, \`fetch\`, \`parent\` |
| \`+page.server.ts\`| Server only    | All above + \`cookies\`, \`locals\`, form actions |

Use \`+page.server.ts\` when you need \`cookies\`, \`locals\`, or sensitive data. Use \`+page.ts\` when you want the load to re-run on client-side navigation (e.g. for real-time updates).

## Concepts Recap

- **load** — Runs before page; returns \`data\` prop
- **params** — Dynamic route values
- **url** — \`searchParams\`, \`pathname\`, etc.
- **fetch** — SvelteKit's enhanced fetch for SSR and same-origin
- **error()** — Throw to show error page
- **redirect()** — Redirect before render

## Hands-On: Load Indicator Data

1. Create \`src/routes/indicators/[slug]/+page.server.ts\`:

\`\`\`typescript
import { error } from "@sveltejs/kit";

const INDICATORS: Record<string, { name: string; description: string }> = {
  rsi: { name: "RSI", description: "Relative Strength Index (0–100)" },
  macd: { name: "MACD", description: "Moving Average Convergence Divergence" },
  bollinger: { name: "Bollinger Bands", description: "Volatility bands" },
};

export async function load({ params, url }) {
  const slug = params.slug?.toLowerCase() ?? "";
  const period = url.searchParams.get("period") ?? "daily";

  if (!(slug in INDICATORS)) {
    throw error(404, \`Unknown indicator: \${params.slug}\`);
  }

  return {
    slug,
    period,
    indicator: INDICATORS[slug],
  };
}
\`\`\`

2. Update \`src/routes/indicators/[slug]/+page.svelte\`:

\`\`\`svelte
<script lang="ts">
  import type { PageData } from './$types';

  let { data }: { data: PageData } = $props();
<\/script>

<h1>{data.indicator.name}</h1>
<p>{data.indicator.description}</p>
<p>Period: {data.period}</p>
\`\`\`

3. Add a redirect in the root \`+page.ts\` if you want \`/\` to redirect to \`/indicators\`:

\`\`\`typescript
import { redirect } from "@sveltejs/kit";

export function load() {
  throw redirect(302, "/indicators");
}
\`\`\`

4. Visit \`/indicators/rsi\`, \`/indicators/unknown\`, and \`/indicators/rsi?period=weekly\` to test.

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add load function: params, url, fetch, error, redirect"
\`\`\`

---

**Next up:** Form actions—actions, formData, use:enhance, and $page.form.
`;export{n as default};
