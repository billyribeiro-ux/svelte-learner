const n=`---
title: Layouts and Navigation
module: 6
order: 2
concepts:
  - +layout.svelte and nested layouts
  - $page store for current route info
  - <a> vs goto() for navigation
  - Active link styling
---

## Key Concepts

- **+layout.svelte** — Shared UI; can be nested per route segment
- **$page** — Store with \`url\`, \`params\`, \`route\`, and more
- **&lt;a&gt;** — Use for real navigation (recommended)
- **goto()** — Imperative navigation when needed
- **Active link** — Style current page via \`$page.url.pathname\`

## Why Layouts Matter for Trading Sites

A trading indicators site typically has a sidebar or top nav (Dashboard, Indicators, Watchlist). That shared shell belongs in a layout so every page inherits it without repeating markup.

## +layout.svelte

Layouts wrap their child routes. A root layout wraps everything; nested layouts wrap only routes under that folder.

\`\`\`
src/routes/
├── +layout.svelte        → wraps /, /indicators, /watchlist
├── +page.svelte
├── indicators/
│   ├── +layout.svelte    → wraps /indicators, /indicators/rsi
│   ├── +page.svelte
│   └── [slug]/
│       └── +page.svelte
└── watchlist/
    └── +page.svelte
\`\`\`

\`\`\`svelte
<!-- src/routes/+layout.svelte -->
<script lang="ts">
  let { data, children } = $props();
<\/script>

<header>
  <h1>Trading Indicators</h1>
  <nav>
    <a href="/">Dashboard</a>
    <a href="/indicators">Indicators</a>
    <a href="/watchlist">Watchlist</a>
  </nav>
</header>

<main>
  {@render children()}
</main>
\`\`\`

## The $page Store

\`$page\` from \`$app/stores\` gives you the current route and request info:

| Property | Description |
|----------|-------------|
| \`url\` | Full URL object (pathname, search, hash) |
| \`params\` | Dynamic route params (e.g. \`slug\`) |
| \`route\` | Route ID (e.g. \`/indicators/[slug]\`) |
| \`data\` | Data from load functions |
| \`form\` | Form action result |

\`\`\`svelte
<script lang="ts">
  import { page } from "$app/stores";
<\/script>

<!-- Current path: {$page.url.pathname} -->
<!-- Slug param: {$page.params.slug} -->
\`\`\`

## &lt;a&gt; vs goto()

**Prefer \`<a href="...">\`** for navigation. It’s semantic, supports middle-click, and works with SvelteKit’s client-side routing.

\`\`\`svelte
<a href="/indicators/rsi">RSI</a>
<a href="/indicators/macd">MACD</a>
\`\`\`

Use \`goto()\` when you need to navigate from JavaScript (e.g. after form submit or conditional redirect):

\`\`\`svelte
<script lang="ts">
  import { goto } from "$app/navigation";
<\/script>

<button onclick={() => goto("/indicators")}>
  Go to Indicators
</button>

<!-- With options -->
{goto("/indicators", { replaceState: true, keepFocus: true })}
\`\`\`

| Option | Purpose |
|--------|---------|
| \`replaceState\` | Replace history instead of pushing |
| \`keepFocus\` | Keep focus after navigation |
| \`invalidateAll\` | Re-run all load functions |

## Active Link Styling

Compare \`$page.url.pathname\` to the link’s \`href\` to mark the current page:

\`\`\`svelte
<script lang="ts">
  import { page } from "$app/stores";

  const navLinks = [
    { href: "/", label: "Dashboard" },
    { href: "/indicators", label: "Indicators" },
    { href: "/watchlist", label: "Watchlist" },
  ];
<\/script>

<nav>
  {#each navLinks as link}
    <a
      href={link.href}
      class:active={$page.url.pathname === link.href || ($page.url.pathname.startsWith(link.href + "/") && link.href !== "/")}
    >
      {link.label}
    </a>
  {/each}
</nav>

<style>
  a {
    padding: 0.5rem 1rem;
    text-decoration: none;
    color: #64748b;
  }
  a:hover {
    color: #0f172a;
  }
  a.active {
    font-weight: 600;
    color: #2563eb;
  }
</style>
\`\`\`

For \`/indicators\` and \`/indicators/rsi\`, both can highlight "Indicators" by checking \`pathname.startsWith(link.href + "/")\` and excluding the root \`/\`.

## Concepts Recap

- **+layout.svelte** — Shared UI; nest layouts for route segments
- **$page** — Current \`url\`, \`params\`, \`route\`, \`data\`, \`form\`
- **&lt;a href&gt;** — Prefer for navigation
- **goto()** — Use for imperative navigation
- **Active link** — Compare \`$page.url.pathname\` with \`href\`

## Hands-On: Nav with Active State

1. Update \`src/routes/+layout.svelte\`:

\`\`\`svelte
<script lang="ts">
  import { page } from "$app/stores";

  const links = [
    { href: "/", label: "Dashboard" },
    { href: "/indicators", label: "Indicators" },
    { href: "/watchlist", label: "Watchlist" },
  ];

  function isActive(href: string): boolean {
    if (href === "/") return $page.url.pathname === "/";
    return $page.url.pathname === href || $page.url.pathname.startsWith(href + "/");
  }
<\/script>

<nav>
  {#each links as link}
    <a href={link.href} class:active={isActive(link.href)}>
      {link.label}
    </a>
  {/each}
</nav>

{@render children()}

<style>
  nav {
    display: flex;
    gap: 1rem;
    padding: 1rem;
    border-bottom: 1px solid #e2e8f0;
  }
  a {
    text-decoration: none;
    color: #64748b;
  }
  a.active {
    color: #2563eb;
    font-weight: 600;
  }
</style>
\`\`\`

2. Add a nested layout for \`/indicators\` with a sub-nav for RSI, MACD, etc., using the same active-link pattern.

3. Run \`pnpm dev\` and click through—active links should highlight correctly.

## Git Checkpoint

\`\`\`bash
git add src/routes/+layout.svelte
git commit -m "Add layouts and navigation with active link styling"
\`\`\`

---

**Next up:** Loading data—load functions, params, url, fetch, and redirect.
`;export{n as default};
