const n=`---
title: Hero & Intro
module: 7
order: 3
---

## Overview

Build the hero section with headline, CTA, StatsBar, and GSAP animations. This is the first thing visitors see and sets the tone for the site.

## File Paths

\`\`\`
src/lib/components/
├── Hero.svelte
├── StatsBar.svelte
└── (optional) lib/gsap.ts
\`\`\`

## Step 1: Install GSAP

\`\`\`bash
npm install gsap
\`\`\`

## Step 2: StatsBar Component

Create \`src/lib/components/StatsBar.svelte\`:

\`\`\`svelte
<script lang="ts">
  const stats = [
    { value: '50K+', label: 'Active Traders' },
    { value: '99%', label: 'Uptime' },
    { value: '4.9', label: 'Avg Rating' }
  ];
<\/script>

<div class="stats-bar">
  {#each stats as stat}
    <div class="stat">
      <span class="stat-value">{stat.value}</span>
      <span class="stat-label">{stat.label}</span>
    </div>
  {/each}
</div>

<style>
  .stats-bar {
    display: flex;
    gap: var(--space-8);
    justify-content: center;
    flex-wrap: wrap;
    padding: var(--space-6);
  }
  .stat {
    text-align: center;
  }
  .stat-value {
    display: block;
    font-size: var(--text-2xl);
    font-weight: 700;
    color: var(--color-primary);
  }
  .stat-label {
    font-size: var(--text-sm);
    color: var(--color-text-muted);
  }
</style>
\`\`\`

## Step 3: Hero Component with GSAP

Create \`src/lib/components/Hero.svelte\`:

\`\`\`svelte
<script lang="ts">
  import { onMount } from 'svelte';
  import gsap from 'gsap';
  import StatsBar from './StatsBar.svelte';

  let heroRef: HTMLDivElement;
  let headlineRef: HTMLHeadingElement;
  let ctaRef: HTMLDivElement;
  let statsRef: HTMLDivElement;

  onMount(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });
    tl.fromTo(heroRef, { opacity: 0 }, { opacity: 1, duration: 0.3 })
      .fromTo(headlineRef, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, '-=0.2')
      .fromTo(ctaRef, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4 }, '-=0.3')
      .fromTo(statsRef, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4 }, '-=0.2');
  });
<\/script>

<div class="hero" bind:this={heroRef}>
  <div class="hero-content">
    <h1 bind:this={headlineRef}>
      Smarter Trading Starts Here
    </h1>
    <p class="tagline">
      Professional technical indicators for serious traders. Backtest, deploy, profit.
    </p>
    <div class="cta" bind:this={ctaRef}>
      <a href="/indicators" class="btn btn-primary">Browse Indicators</a>
      <a href="/about" class="btn btn-secondary">Learn More</a>
    </div>
  </div>
  <div class="stats-wrapper" bind:this={statsRef}>
    <StatsBar />
  </div>
</div>

<style>
  .hero {
    text-align: center;
    padding: var(--space-16) var(--space-8);
    max-width: 800px;
    margin: 0 auto;
  }
  h1 {
    font-size: var(--text-3xl);
    margin-bottom: var(--space-4);
  }
  .tagline {
    color: var(--color-text-muted);
    margin-bottom: var(--space-8);
  }
  .cta { display: flex; gap: var(--space-4); justify-content: center; flex-wrap: wrap; }
  .btn {
    padding: var(--space-2) var(--space-6);
    border-radius: var(--radius-md);
    font-weight: 600;
    text-decoration: none;
    transition: transform 0.2s;
  }
  .btn-primary { background: var(--color-primary); color: white; }
  .btn-secondary { border: 2px solid var(--color-primary); color: var(--color-primary); }
</style>
\`\`\`

## Step 4: Add Hero to Home Page

Update \`src/routes/+page.svelte\`:

\`\`\`svelte
<script>
  import Hero from '$lib/components/Hero.svelte';
<\/script>

<Hero />
\`\`\`

## Hands-On Checklist

1. [ ] Install GSAP
2. [ ] Create \`StatsBar.svelte\` with 3+ stats
3. [ ] Create \`Hero.svelte\` with headline, tagline, CTAs
4. [ ] Add GSAP timeline in \`onMount\` for staggered animations
5. [ ] Import Hero in \`+page.svelte\`
6. [ ] Test animations and responsiveness

## Git Checkpoint

\`\`\`bash
git add src/lib/components/Hero.svelte src/lib/components/StatsBar.svelte
git commit -m "Add Hero, StatsBar, GSAP animations"
\`\`\`

---

**Next up:** Features Showcase—FeaturesGrid, IndicatorCard, Testimonials.
`;export{n as default};
