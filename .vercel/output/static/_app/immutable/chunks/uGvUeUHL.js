const n=`---
title: Features Showcase
module: 7
order: 4
---

## Overview

Build the features section with FeaturesGrid, IndicatorCard components, and a Testimonials block. Showcase product benefits and social proof.

## File Paths

\`\`\`
src/lib/components/
├── FeaturesGrid.svelte
├── IndicatorCard.svelte
└── Testimonials.svelte
\`\`\`

## Step 1: IndicatorCard Component

Create \`src/lib/components/IndicatorCard.svelte\`:

\`\`\`svelte
<script lang="ts">
  import type { Indicator } from '$lib/types/indicator';

  let { indicator }: { indicator: Indicator } = $props();
<\/script>

<article class="card">
  <h3>{indicator.name}</h3>
  <p class="tagline">{indicator.tagline}</p>
  <p class="description">{indicator.description}</p>
  <ul class="features">
    {#each indicator.features as feature}
      <li>{feature}</li>
    {/each}
  </ul>
  <a href="/indicators/{indicator.slug}" class="card-link">View Details →</a>
</article>

<style>
  .card {
    border: 1px solid rgba(0,0,0,0.08);
    border-radius: var(--radius-lg);
    padding: var(--space-6);
    transition: box-shadow 0.2s;
  }
  .card:hover { box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
  .tagline { color: var(--color-primary); font-weight: 600; margin-bottom: var(--space-2); }
  .features { list-style: none; padding: 0; }
  .features li::before { content: '✓ '; color: var(--color-primary); }
  .card-link { display: inline-block; margin-top: var(--space-4); color: var(--color-primary); font-weight: 600; }
</style>
\`\`\`

## Step 2: FeaturesGrid Component

Create \`src/lib/components/FeaturesGrid.svelte\`:

\`\`\`svelte
<script lang="ts">
  import IndicatorCard from './IndicatorCard.svelte';
  import { indicators } from '$lib/data/indicators';
<\/script>

<section class="features-section" aria-labelledby="features-heading">
  <h2 id="features-heading">Popular Indicators</h2>
  <div class="grid">
    {#each indicators.slice(0, 3) as indicator}
      <IndicatorCard {indicator} />
    {/each}
  </div>
  <a href="/indicators" class="view-all">View all indicators →</a>
</section>

<style>
  .features-section {
    padding: var(--space-16) var(--space-8);
    max-width: 1200px;
    margin: 0 auto;
  }
  h2 { text-align: center; margin-bottom: var(--space-12); }
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: var(--space-8);
  }
  .view-all {
    display: block;
    text-align: center;
    margin-top: var(--space-8);
    color: var(--color-primary);
    font-weight: 600;
  }
</style>
\`\`\`

## Step 3: Testimonials Component

Create \`src/lib/components/Testimonials.svelte\`:

\`\`\`svelte
<script lang="ts">
  const testimonials = [
    {
      quote: 'These indicators transformed my trading. Simple, clear signals.',
      author: 'Sarah T.',
      role: 'Day Trader'
    },
    {
      quote: 'Finally, backtest-ready indicators that actually work in live markets.',
      author: 'Mike R.',
      role: 'Swing Trader'
    }
  ];
<\/script>

<section class="testimonials" aria-labelledby="testimonials-heading">
  <h2 id="testimonials-heading">What Traders Say</h2>
  <div class="testimonials-grid">
    {#each testimonials as t}
      <blockquote class="testimonial">
        <p>"{t.quote}"</p>
        <footer>— {t.author}, {t.role}</footer>
      </blockquote>
    {/each}
  </div>
</section>

<style>
  .testimonials {
    padding: var(--space-16) var(--space-8);
    background: var(--color-bg);
  }
  h2 { text-align: center; margin-bottom: var(--space-12); }
  .testimonials-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: var(--space-8);
    max-width: 900px;
    margin: 0 auto;
  }
  .testimonial {
    padding: var(--space-6);
    background: white;
    border-radius: var(--radius-lg);
    border-left: 4px solid var(--color-primary);
  }
</style>
\`\`\`

## Step 4: Add to Home Page

Update \`src/routes/+page.svelte\`:

\`\`\`svelte
<script>
  import Hero from '$lib/components/Hero.svelte';
  import FeaturesGrid from '$lib/components/FeaturesGrid.svelte';
  import Testimonials from '$lib/components/Testimonials.svelte';
<\/script>

<Hero />
<FeaturesGrid />
<Testimonials />
\`\`\`

## Hands-On Checklist

1. [ ] Create \`IndicatorCard.svelte\` with props from \`Indicator\` type
2. [ ] Create \`FeaturesGrid.svelte\` using indicators from data
3. [ ] Create \`Testimonials.svelte\` with 2+ testimonials
4. [ ] Add FeaturesGrid and Testimonials to home page
5. [ ] Verify links to \`/indicators\` and \`/indicators/[slug]\` work

## Git Checkpoint

\`\`\`bash
git add src/lib/components/FeaturesGrid.svelte src/lib/components/IndicatorCard.svelte src/lib/components/Testimonials.svelte
git commit -m "Add FeaturesGrid, IndicatorCard, Testimonials"
\`\`\`

---

**Next up:** FAQ, Newsletter & CTA—FAQ accordion, NewsletterSignup, CTASection.
`;export{n as default};
