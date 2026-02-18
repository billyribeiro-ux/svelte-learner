---
title: SEO and Meta Tags
module: 7
order: 10
---

## Overview

Add comprehensive SEO: dynamic meta tags (title, description, Open Graph, Twitter Card), a `sitemap.xml` for search engines, and `robots.txt`. Each page gets proper metadata for sharing and search visibility.

## File Paths

```
src/lib/components/
└── SEO.svelte

src/routes/
├── sitemap.xml/
│   └── +server.ts
├── robots.txt/
│   └── +server.ts
└── +layout.svelte  (or +layout.ts for default meta)
```

## Step 1: Create the SEO Component

Create `src/lib/components/SEO.svelte` with this **entire** contents:

```svelte
<script lang="ts">
  let {
    title = 'Trading Indicators — Professional Technical Analysis',
    description = 'Professional technical analysis indicators for serious traders. Backtest, deploy, and trade with confidence.',
    image = '/og-image.png',
    canonical = ''
  }: {
    title?: string;
    description?: string;
    image?: string;
    canonical?: string;
  } = $props();

  const siteUrl = 'https://tradingindicators.com';
  const fullImage = image.startsWith('http') ? image : `${siteUrl}${image}`;
  const fullCanonical = canonical ? `${siteUrl}${canonical}` : siteUrl;
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />

  <!-- Open Graph (Facebook, LinkedIn, etc.) -->
  <meta property="og:type" content="website" />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:image" content={fullImage} />
  <meta property="og:url" content={fullCanonical} />
  <meta property="og:site_name" content="Trading Indicators" />

  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={title} />
  <meta name="twitter:description" content={description} />
  <meta name="twitter:image" content={fullImage} />

  <!-- Canonical URL (prevents duplicate content issues) -->
  <link rel="canonical" href={fullCanonical} />
</svelte:head>
```

### What Each Part Does

- `svelte:head` — Svelte's way to inject content into the document `<head>`
- `og:` — Open Graph; when someone shares your link, social platforms use these
- `twitter:` — Twitter Card; controls how the link preview looks on Twitter
- `canonical` — Tells search engines the "official" URL; avoids duplicate content penalties
- `fullImage` / `fullCanonical` — Absolute URLs required; relative paths don't work for social sharing

## Step 2: Use SEO Component in Layout or Pages

**Option A: Per-page overrides.** Add SEO to pages that need custom meta. Example for the About page:

In `src/routes/about/+page.svelte`, add at the top of the script:

```svelte
<script lang="ts">
  import SEO from '$lib/components/SEO.svelte';
  import AboutHero from '$lib/components/AboutHero.svelte';
  // ...
</script>

<SEO
  title="About — Trading Indicators"
  description="From Goldman Sachs to Simpler Trading. 20+ years building trading systems. Meet the team behind Trading Indicators."
  canonical="/about"
/>
<main>
  <AboutHero />
  ...
</main>
```

**Option B: Layout with data.** Use `$page.url.pathname` to set defaults in the root layout. Add the SEO component and meta logic to your existing `src/routes/+layout.svelte` (you already have Header, Footer from the Layout lesson):

```svelte
<script lang="ts">
  import { page } from '$app/stores';
  import SEO from '$lib/components/SEO.svelte';
  import Header from '$lib/components/Header.svelte';
  import Footer from '$lib/components/Footer.svelte';
  // ... your other imports

  const defaults: Record<string, { title: string; description: string }> = {
    '/': {
      title: 'Trading Indicators — Professional Technical Analysis',
      description: 'Professional technical analysis indicators for serious traders. Backtest, deploy, and trade with confidence.'
    },
    '/about': {
      title: 'About — Trading Indicators',
      description: 'From Goldman Sachs to Simpler Trading. Meet the team behind Trading Indicators.'
    },
    '/contact': {
      title: 'Contact — Trading Indicators',
      description: 'Have a question or feedback? Get in touch with the Trading Indicators team.'
    },
    '/indicators': {
      title: 'All Indicators — Trading Indicators',
      description: 'Browse our full suite of technical analysis indicators for traders.'
    }
  };

  const meta = $derived(defaults[$page.url.pathname] ?? {
    title: 'Trading Indicators',
    description: 'Professional technical analysis indicators for serious traders.'
  });
</script>

<SEO title={meta.title} description={meta.description} canonical={$page.url.pathname} />
<Header />
<main>
  {@render children()}
</main>
<Footer />
```

For **indicator detail pages** (`/indicators/[slug]`), you need dynamic meta. Add to the `[slug]` load function and pass to a layout or use a different approach—see Step 4.

## Step 3: Add Dynamic SEO for Indicator Pages

Update `src/routes/indicators/[slug]/+page.ts` to return meta for the load:

```typescript
// Add to the return in the load function:
return {
  indicator,
  related,
  title: `${indicator.name} — Trading Indicators`,
  description: indicator.tagline,
  canonical: `/indicators/${indicator.slug}`
};
```

Then in `src/routes/indicators/[slug]/+page.svelte`:

```svelte
<script lang="ts">
  import type { PageData } from './$types';
  import SEO from '$lib/components/SEO.svelte';
  import IndicatorDetail from '$lib/components/IndicatorDetail.svelte';

  let { data }: { data: PageData } = $props();
</script>

<SEO
  title={data.title}
  description={data.description}
  canonical={data.canonical}
/>
<IndicatorDetail indicator={data.indicator} related={data.related} />
```

You'll need to add `title`, `description`, `canonical` to the load return (they're optional; the layout can fall back to defaults if the slug layout doesn't use a per-page SEO).

## Step 4: Create sitemap.xml

Create `src/routes/sitemap.xml/+server.ts` with this **entire** contents:

```typescript
import { indicators } from '$lib/data/indicators';

const SITE = 'https://tradingindicators.com';

const staticPages = [
  { path: '/', priority: '1.0', changefreq: 'weekly' },
  { path: '/indicators', priority: '0.9', changefreq: 'weekly' },
  { path: '/about', priority: '0.7', changefreq: 'monthly' },
  { path: '/contact', priority: '0.7', changefreq: 'monthly' }
];

function urlNode(path: string, priority: string, changefreq: string) {
  return `  <url>
    <loc>${SITE}${path}</loc>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
}

export function GET() {
  const urls = [
    ...staticPages.map((p) => urlNode(p.path, p.priority, p.changefreq)),
    ...indicators.map((i) => urlNode(`/indicators/${i.slug}`, '0.8', 'weekly'))
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'max-age=3600'
    }
  });
}
```

### What Each Part Does

- `+server.ts` — SvelteKit API route; `GET` handles requests to `/sitemap.xml`
- `urlset` — Standard sitemap XML format; search engines crawl these URLs
- `priority` — Hint to search engines (0.0–1.0); not a direct ranking factor
- `changefreq` — Hint for crawl frequency

## Step 5: Create robots.txt

Create `src/routes/robots.txt/+server.ts` with this **entire** contents:

```typescript
const SITE = 'https://tradingindicators.com';

export function GET() {
  const text = `User-agent: *
Allow: /
Sitemap: ${SITE}/sitemap.xml
`;

  return new Response(text, {
    headers: {
      'Content-Type': 'text/plain',
      'Cache-Control': 'max-age=3600'
    }
  });
}
```

### What Each Part Does

- `User-agent: *` — Applies to all crawlers
- `Allow: /` — Crawl all pages; use `Disallow: /admin` to block specific paths
- `Sitemap:` — Tells crawlers where to find your sitemap

## Step 6: Add JSON-LD Structured Data (Optional)

For rich search results, add Organization schema. Create `src/lib/components/StructuredData.svelte`:

```svelte
<script lang="ts">
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Trading Indicators',
    url: 'https://tradingindicators.com',
    description: 'Professional technical analysis indicators for serious traders.',
    contactPoint: {
      '@type': 'ContactPoint',
      email: 'support@tradingindicators.com',
      contactType: 'customer service'
    }
  };
</script>

<svelte:head>
  {@html `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`}
</svelte:head>
```

Add this to your root layout (once). **Note:** `{@html}` is safe here because we control the content; never use `{@html}` with user input.

## Step 7: Create OG Image (Optional)

Social shares need an image. Create a 1200×630 image and place it in `static/og-image.png`. Update the `image` prop in SEO when you have page-specific images.

## Expected Output

- View source: `<title>`, `<meta name="description">`, `og:` and `twitter:` tags in `<head>`
- Visit `/sitemap.xml` — XML list of URLs
- Visit `/robots.txt` — Plain text with Allow and Sitemap

## Hands-On Checklist

1. [ ] Create `SEO.svelte` with title, description, OG, Twitter, canonical
2. [ ] Add SEO to layout with path-based defaults, or to each page
3. [ ] Add dynamic SEO to indicator detail pages
4. [ ] Create `sitemap.xml/+server.ts`
5. [ ] Create `robots.txt/+server.ts`
6. [ ] (Optional) Add StructuredData.svelte to layout
7. [ ] (Optional) Add `static/og-image.png`

## Git Checkpoint

```bash
git add src/lib/components/SEO.svelte src/routes/sitemap.xml src/routes/robots.txt src/routes/+layout.svelte src/routes/indicators/\[slug\]/+page.svelte
git commit -m "Add SEO: meta tags, sitemap, robots.txt"
```

---

**Next up:** Accessibility Audit—keyboard, ARIA, focus styles, reduced motion.
