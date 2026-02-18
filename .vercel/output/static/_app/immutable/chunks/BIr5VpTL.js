const n=`---
title: Project Structure
module: 6
order: 1
concepts:
  - File-based routing
  - routes/, +page.svelte, +layout.svelte
  - +page.ts load functions
  - [slug] dynamic routes
  - $lib for reusable code
---

## Key Concepts

- **File-based routing** — URL paths map directly to file paths
- **+page.svelte** — Page component for a route
- **+layout.svelte** — Wraps child routes with shared UI
- **+page.ts** — Loads data before the page renders
- **[slug]** — Dynamic route segments
- **$lib** — Shared utilities and components

## Why SvelteKit for Trading Indicators

A trading indicators site needs multiple pages (dashboard, indicator detail, watchlist), shared headers and sidebars, and data loading before render. SvelteKit's file-based routing and conventions make this straightforward.

## The \`routes/\` Directory

Every URL is built from the \`src/routes/\` folder. A file named \`+page.svelte\` becomes a page at that path:

\`\`\`
src/routes/
├── +page.svelte          → /
├── +layout.svelte        → wraps all routes
├── indicators/
│   ├── +page.svelte      → /indicators
│   └── [slug]/
│       └── +page.svelte  → /indicators/rsi, /indicators/macd, etc.
├── watchlist/
│   └── +page.svelte      → /watchlist
└── about/
    └── +page.svelte      → /about
\`\`\`

## +page.svelte

The main page component. Renders when a user visits the route.

\`\`\`svelte
<!-- src/routes/+page.svelte -->
<script lang="ts">
  import type { PageData } from "./$types";

  let { data }: { data: PageData } = $props();
<\/script>

<h1>Trading Indicators Dashboard</h1>
<p>Welcome to your indicators site. Data: {JSON.stringify(data)}</p>
\`\`\`

\`data\` comes from a \`+page.ts\` or \`+page.server.ts\` load function, if one exists.

## +layout.svelte

Wraps every child route. Use it for nav, headers, or sidebars.

\`\`\`svelte
<!-- src/routes/+layout.svelte -->
<script lang="ts">
  let { data, children } = $props();
<\/script>

<nav>
  <a href="/">Dashboard</a>
  <a href="/indicators">Indicators</a>
  <a href="/watchlist">Watchlist</a>
</nav>

<main>
  {@render children()}
</main>
\`\`\`

\`{@render children()}\` renders the child route content (Svelte 5 snippets replace the old \`<slot />\`).

## +page.ts

Runs before the page renders. Use it to load data or redirect.

\`\`\`typescript
// src/routes/indicators/+page.ts
export function load({ params, url }) {
  const query = url.searchParams.get("period") ?? "daily";
  return {
    period: query,
    indicators: ["RSI", "MACD", "Bollinger Bands"],
  };
}
\`\`\`

Return an object; it becomes the \`data\` prop in \`+page.svelte\`.

## Dynamic Routes: [slug]

Square brackets create dynamic segments. A folder named \`[slug]\` captures that part of the URL.

\`\`\`
src/routes/indicators/[slug]/+page.svelte  → /indicators/rsi, /indicators/macd
\`\`\`

\`\`\`svelte
<!-- src/routes/indicators/[slug]/+page.svelte -->
<script lang="ts">
  import type { PageData } from "./$types";

  let { data }: { data: PageData } = $props();
<\/script>

<h1>Indicator: {data.slug}</h1>
<p>Details for {data.slug}...</p>
\`\`\`

\`\`\`typescript
// src/routes/indicators/[slug]/+page.ts
export function load({ params }) {
  const slug = params.slug; // "rsi" or "macd"
  return {
    slug,
    description: getIndicatorDescription(slug),
  };
}
\`\`\`

## $lib

Import shared code from \`$lib\` — no relative path crawling.

\`\`\`
src/lib/
├── indicator-utils.ts    → import from "$lib/indicator-utils"
├── components/
│   └── IndicatorCard.svelte  → import from "$lib/components/IndicatorCard"
└── types.ts              → import from "$lib/types"
\`\`\`

\`\`\`svelte
<script lang="ts">
  import { formatRSI } from "$lib/indicator-utils";
  import IndicatorCard from "$lib/components/IndicatorCard.svelte";
<\/script>
\`\`\`

## Concepts Recap

- **routes/** — File structure = URL structure
- **+page.svelte** — Page UI
- **+layout.svelte** — Shared UI wrapper; \`{@render children()}\` for children
- **+page.ts** — Load data; returns \`data\` prop
- **[slug]** — Dynamic route parameter
- **$lib** — Reusable code and components

## Hands-On: Indicators Project Structure

1. Create a SvelteKit project:

\`\`\`bash
pnpm create svelte@latest indicators-site --template skeleton
cd indicators-site
pnpm install
\`\`\`

2. Add folders and files:

\`\`\`
src/
├── lib/
│   └── indicator-utils.ts
├── routes/
│   ├── +layout.svelte
│   ├── +page.svelte
│   ├── +page.ts
│   └── indicators/
│       ├── +page.svelte
│       └── [slug]/
│           ├── +page.svelte
│           └── +page.ts
\`\`\`

3. Create \`src/lib/indicator-utils.ts\`:

\`\`\`typescript
export function formatRSI(value: number): string {
  return value.toFixed(1);
}

export const INDICATORS = ["RSI", "MACD", "Bollinger Bands", "EMA"] as const;
\`\`\`

4. In \`+page.ts\`, return \`{ indicators: INDICATORS }\`. In \`indicators/[slug]/+page.ts\`, return \`{ slug: params.slug }\`.

5. Visit \`/\`, \`/indicators\`, and \`/indicators/rsi\` and confirm routing works.

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add SvelteKit project structure: routes, layouts, [slug], $lib"
\`\`\`

---

**Next up:** Layouts and navigation—linking between pages and active link styling.
`;export{n as default};
