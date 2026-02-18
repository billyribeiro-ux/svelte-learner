---
title: Individual Indicator Pages
module: 7
order: 7
---

## Overview

Build dynamic pages at `/indicators/[slug]`—for example `/indicators/ma-crossover`—that display a single indicator's details, pricing, and related indicators. Uses SvelteKit's `[slug]` dynamic route and load functions from the Loading Data lesson.

## File Paths

```
src/routes/indicators/
└── [slug]/
    ├── +page.ts
    └── +page.svelte

src/lib/
├── data/
│   └── indicators.ts   (add helper functions)
├── components/
│   ├── IndicatorDetail.svelte
│   ├── RelatedIndicators.svelte
│   └── PricingCard.svelte
```

## Step 1: Add Helper Functions to indicators.ts

Open `src/lib/data/indicators.ts` and add these functions at the **end** of the file (after the `indicators` array):

```typescript
import type { Indicator } from '$lib/types/indicator';

export function getIndicatorBySlug(slug: string): Indicator | undefined {
  return indicators.find((i) => i.slug === slug);
}

export function getRelatedIndicators(indicator: Indicator, limit = 2): Indicator[] {
  return indicators
    .filter((i) => i.id !== indicator.id && i.category === indicator.category)
    .slice(0, limit);
}
```

### What Each Part Does

- `getIndicatorBySlug(slug)` — Finds the indicator whose `slug` matches the URL; returns `undefined` if not found
- `getRelatedIndicators(indicator)` — Same category, excludes current indicator; useful for "You might also like" section

**Note:** If your file only exports `indicators`, the full file should look like:

```typescript
import type { Indicator } from '$lib/types/indicator';

export const indicators: Indicator[] = [
  // ... your existing indicators
];

export function getIndicatorBySlug(slug: string): Indicator | undefined {
  return indicators.find((i) => i.slug === slug);
}

export function getRelatedIndicators(indicator: Indicator, limit = 2): Indicator[] {
  return indicators
    .filter((i) => i.id !== indicator.id && i.category === indicator.category)
    .slice(0, limit);
}
```

## Step 2: Create the Load Function

Create `src/routes/indicators/[slug]/+page.ts` with this **entire** contents:

```typescript
import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';
import { getIndicatorBySlug, getRelatedIndicators } from '$lib/data/indicators';

export const load: PageLoad = ({ params }) => {
  const slug = params.slug;
  const indicator = getIndicatorBySlug(slug);

  if (!indicator) {
    throw error(404, `Indicator "${slug}" not found`);
  }

  const related = getRelatedIndicators(indicator);

  return {
    indicator,
    related
  };
};
```

### What Each Part Does

- `params.slug` — From the URL; e.g. `/indicators/ma-crossover` → `slug === 'ma-crossover'`
- `error(404, message)` — SvelteKit's helper; throws and shows the nearest `+error.svelte` with status 404
- Return object — Becomes `data` in the page: `data.indicator`, `data.related`

## Step 3: Create PricingCard Component

Create `src/lib/components/PricingCard.svelte` with this **entire** contents:

```svelte
<script lang="ts">
  import type { Indicator } from '$lib/types/indicator';

  let { indicator }: { indicator: Indicator } = $props();
</script>

<div class="pricing-card">
  <div class="price">${indicator.price}</div>
  <p class="price-note">One-time purchase. Updates included.</p>
  <a href="/contact?subject=Purchase {indicator.name}" class="btn btn-primary">Get This Indicator</a>
</div>

<style>
  .pricing-card {
    border: 2px solid var(--color-primary);
    border-radius: var(--radius-lg);
    padding: var(--space-8);
    text-align: center;
  }
  .price {
    font-size: var(--text-3xl);
    font-weight: 800;
    color: var(--color-primary);
    margin-bottom: var(--space-2);
  }
  .price-note {
    font-size: var(--text-sm);
    color: var(--color-text-muted);
    margin-bottom: var(--space-6);
  }
  .btn {
    display: inline-block;
    padding: var(--space-2) var(--space-6);
    border-radius: var(--radius-md);
    font-weight: 600;
    text-decoration: none;
    transition: opacity 0.2s;
  }
  .btn:hover { opacity: 0.9; }
  .btn-primary { background: var(--color-primary); color: white; }
</style>
```

### What Each Part Does

- `href="/contact?subject=..."` — Pre-fills contact form subject (you'll wire this in the Contact lesson)
- Design tokens — Uses `--color-primary`, `--radius-lg` for consistency with the rest of the site

## Step 4: Create RelatedIndicators Component

Create `src/lib/components/RelatedIndicators.svelte` with this **entire** contents:

```svelte
<script lang="ts">
  import type { Indicator } from '$lib/types/indicator';
  import IndicatorCard from './IndicatorCard.svelte';

  let { related }: { related: Indicator[] } = $props();
</script>

{#if related.length > 0}
  <section class="related-section" aria-labelledby="related-heading">
    <h2 id="related-heading">You Might Also Like</h2>
    <div class="related-grid">
      {#each related as indicator (indicator.id)}
        <IndicatorCard {indicator} />
      {/each}
    </div>
  </section>
{/if}

<style>
  .related-section {
    margin-top: var(--space-16);
    padding-top: var(--space-8);
    border-top: 1px solid rgba(0, 0, 0, 0.08);
  }
  h2 { margin-bottom: var(--space-6); }
  .related-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: var(--space-6);
  }
</style>
```

### What Each Part Does

- `{#if related.length > 0}` — Only show section when there are related indicators
- `IndicatorCard` — Reuses the card from the Features Showcase lesson
- `(indicator.id)` — Key block for efficient list updates

## Step 5: Create IndicatorDetail Component

Create `src/lib/components/IndicatorDetail.svelte` with this **entire** contents:

```svelte
<script lang="ts">
  import type { Indicator } from '$lib/types/indicator';
  import PricingCard from './PricingCard.svelte';
  import RelatedIndicators from './RelatedIndicators.svelte';

  let { indicator, related }: { indicator: Indicator; related: Indicator[] } = $props();
</script>

<article class="indicator-detail">
  <header class="detail-header">
    <span class="category">{indicator.category}</span>
    <h1>{indicator.name}</h1>
    <p class="tagline">{indicator.tagline}</p>
  </header>

  <div class="detail-body">
    <div class="detail-main">
      <p class="description">{indicator.description}</p>

      <h2>Features</h2>
      <ul class="features">
        {#each indicator.features as feature (feature)}
          <li>{feature}</li>
        {/each}
      </ul>
    </div>

    <aside class="detail-sidebar">
      <PricingCard {indicator} />
    </aside>
  </div>

  <RelatedIndicators {related} />
</article>

<style>
  .indicator-detail {
    max-width: 1200px;
    margin: 0 auto;
    padding: var(--space-8);
  }
  .detail-header {
    margin-bottom: var(--space-8);
  }
  .category {
    display: inline-block;
    text-transform: capitalize;
    color: var(--color-text-muted);
    font-size: var(--text-sm);
    margin-bottom: var(--space-2);
  }
  h1 { margin-bottom: var(--space-2); }
  .tagline {
    color: var(--color-primary);
    font-weight: 600;
    font-size: var(--text-lg);
  }
  .detail-body {
    display: grid;
    grid-template-columns: 1fr 280px;
    gap: var(--space-12);
  }
  @media (max-width: 768px) {
    .detail-body {
      grid-template-columns: 1fr;
    }
  }
  .detail-main h2 {
    font-size: var(--text-xl);
    margin: var(--space-6) 0 var(--space-4);
  }
  .features {
    list-style: none;
    padding: 0;
  }
  .features li::before {
    content: '✓ ';
    color: var(--color-primary);
  }
</style>
```

### What Each Part Does

- `article` — Semantic HTML for self-contained content
- `aside` — Sidebar for pricing; screen readers understand the layout
- `grid-template-columns: 1fr 280px` — Main content flexible; sidebar fixed width
- Responsive — On mobile, sidebar stacks below main content

## Step 6: Create the Page Component

Create `src/routes/indicators/[slug]/+page.svelte` with this **entire** contents:

```svelte
<script lang="ts">
  import type { PageData } from './$types';
  import IndicatorDetail from '$lib/components/IndicatorDetail.svelte';

  let { data }: { data: PageData } = $props();
</script>

<IndicatorDetail indicator={data.indicator} related={data.related} />
```

### What Each Part Does

- `PageData` — Typed from `./$types`; includes `indicator` and `related` from the load function
- `data` prop — In SvelteKit, the load return value is passed as `data` to the page

## Step 7: Create a 404 Error Page (Optional but Recommended)

Create `src/routes/indicators/[slug]/+error.svelte` to show a friendly message when an indicator is not found:

```svelte
<script lang="ts">
  import { page } from '$app/stores';
</script>

<div class="error-page">
  <h1>Indicator Not Found</h1>
  <p>We couldn't find that indicator. It may have been removed.</p>
  <a href="/indicators" class="btn">Browse All Indicators</a>
</div>

<style>
  .error-page {
    text-align: center;
    padding: var(--space-16);
  }
  .btn {
    display: inline-block;
    margin-top: var(--space-4);
    padding: var(--space-2) var(--space-6);
    background: var(--color-primary);
    color: white;
    text-decoration: none;
    border-radius: var(--radius-md);
  }
</style>
```

### What Each Part Does

- `+error.svelte` — SvelteKit shows this when `error()` is thrown in the load function
- Nested — Placing it in `[slug]/` means only this route's errors use it; other 404s use the root `+error.svelte` if it exists

## Expected Output

- Visit `/indicators/ma-crossover` — Full indicator page with name, description, features, pricing card, related indicators
- Visit `/indicators/nonexistent` — 404 error page

## Hands-On Checklist

1. [ ] Add `getIndicatorBySlug` and `getRelatedIndicators` to `indicators.ts`
2. [ ] Create `[slug]/+page.ts` with load function and `error(404)`
3. [ ] Create `PricingCard.svelte`
4. [ ] Create `RelatedIndicators.svelte` using `IndicatorCard`
5. [ ] Create `IndicatorDetail.svelte` with layout and sub-components
6. [ ] Create `[slug]/+page.svelte` that renders `IndicatorDetail`
7. [ ] (Optional) Create `[slug]/+error.svelte` for 404
8. [ ] Test valid slug and invalid slug

## Git Checkpoint

```bash
git add src/lib/data/indicators.ts src/lib/components/IndicatorDetail.svelte src/lib/components/RelatedIndicators.svelte src/lib/components/PricingCard.svelte src/routes/indicators/\[slug\]
git commit -m "Add dynamic indicator detail pages with pricing and related indicators"
```

---

**Next up:** About Page—AboutHero, Timeline, CredentialsSection.
