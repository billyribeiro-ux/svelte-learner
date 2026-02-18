const n=`---
title: Indicators Page
module: 7
order: 6
---

## Overview

Build the \`/indicators\` page with a filterable list of indicators and \`IndicatorDetailCard\`. Users can browse by category and click through to detail pages.

## File Paths

\`\`\`
src/routes/
└── indicators/
    ├── +page.svelte
    └── +page.server.ts (optional)

src/lib/components/
└── IndicatorDetailCard.svelte
\`\`\`

## Step 1: IndicatorDetailCard Component

Create \`src/lib/components/IndicatorDetailCard.svelte\` (list variant—compact):

\`\`\`svelte
<script lang="ts">
  import type { Indicator } from '$lib/types/indicator';

  let { indicator }: { indicator: Indicator } = $props();
<\/script>

<a href="/indicators/{indicator.slug}" class="detail-card">
  <div class="card-header">
    <span class="category">{indicator.category}</span>
    <span class="price">\${indicator.price}</span>
  </div>
  <h3>{indicator.name}</h3>
  <p class="tagline">{indicator.tagline}</p>
  <ul class="features">
    {#each indicator.features.slice(0, 2) as f}
      <li>{f}</li>
    {/each}
  </ul>
</a>

<style>
  .detail-card {
    display: block;
    padding: var(--space-6);
    border: 1px solid rgba(0,0,0,0.08);
    border-radius: var(--radius-lg);
    text-decoration: none;
    color: inherit;
    transition: box-shadow 0.2s;
  }
  .detail-card:hover { box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
  .card-header { display: flex; justify-content: space-between; margin-bottom: var(--space-2); }
  .category { text-transform: capitalize; color: var(--color-text-muted); }
  .price { font-weight: 700; color: var(--color-primary); }
  .tagline { color: var(--color-primary); margin-bottom: var(--space-2); }
  .features { list-style: none; padding: 0; font-size: var(--text-sm); }
</style>
\`\`\`

## Step 2: Indicators Page with Filters

Create \`src/routes/indicators/+page.svelte\`:

\`\`\`svelte
<script lang="ts">
  import { indicators } from '$lib/data/indicators';
  import IndicatorDetailCard from '$lib/components/IndicatorDetailCard.svelte';

  const categories = ['all', 'trend', 'momentum', 'volatility', 'volume'];
  let selectedCategory = $state('all');

  const filteredIndicators = $derived(
    selectedCategory === 'all'
      ? indicators
      : indicators.filter((i) => i.category === selectedCategory)
  );
<\/script>

<h1>All Indicators</h1>

<div class="filters">
  {#each categories as cat}
    <button
      class="filter-btn"
      class:active={selectedCategory === cat}
      onclick={() => (selectedCategory = cat)}
    >
      {cat === 'all' ? 'All' : cat}
    </button>
  {/each}
</div>

<div class="grid">
  {#each filteredIndicators as indicator}
    <IndicatorDetailCard {indicator} />
  {/each}
</div>

{#if filteredIndicators.length === 0}
  <p class="empty">No indicators in this category.</p>
{/if}

<style>
  h1 { margin-bottom: var(--space-8); padding: 0 var(--space-8); }
  .filters {
    display: flex;
    gap: var(--space-2);
    flex-wrap: wrap;
    padding: 0 var(--space-8) var(--space-8);
  }
  .filter-btn {
    padding: var(--space-2) var(--space-4);
    border-radius: var(--radius-md);
    border: 1px solid rgba(0,0,0,0.2);
    background: white;
    cursor: pointer;
    transition: all 0.2s;
  }
  .filter-btn:hover { border-color: var(--color-primary); color: var(--color-primary); }
  .filter-btn.active { background: var(--color-primary); color: white; border-color: var(--color-primary); }
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: var(--space-8);
    padding: 0 var(--space-8);
    max-width: 1200px;
  }
  .empty { padding: var(--space-8); }
</style>
\`\`\`

## Step 3: Optional Server Load

Create \`src/routes/indicators/+page.server.ts\` if you later fetch from an API:

\`\`\`typescript
import { indicators } from '$lib/data/indicators';

export function load() {
  return { indicators };
}
\`\`\`

Then in \`+page.svelte\`, use \`data.indicators\` from the load function. For now, importing from \`$lib/data/indicators\` is fine.

## Hands-On Checklist

1. [ ] Create \`IndicatorDetailCard.svelte\` (list/card variant)
2. [ ] Create \`src/routes/indicators/+page.svelte\`
3. [ ] Add category filter buttons
4. [ ] Use \`$derived\` for filtered list
5. [ ] Handle empty state when no matches
6. [ ] Ensure all indicators have valid \`category\` values

## Git Checkpoint

\`\`\`bash
git add src/routes/indicators src/lib/components/IndicatorDetailCard.svelte
git commit -m "Add indicators page with filters and IndicatorDetailCard"
\`\`\`

---

**Next up:** Indicator Detail—[slug] route, RelatedIndicators, PricingCard.
`;export{n as default};
