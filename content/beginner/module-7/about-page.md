---
title: About Page
module: 7
order: 8
---

## Overview

Build the `/about` page with professional copy and visual hierarchy. Includes an AboutHero section, a Timeline of experience, and a CredentialsSection for certifications and affiliations. This supports E-E-A-T (Experience, Expertise, Authoritativeness, Trustworthiness) for SEO.

## File Paths

```
src/routes/about/
└── +page.svelte

src/lib/components/
├── AboutHero.svelte
├── Timeline.svelte
└── CredentialsSection.svelte

src/lib/data/
└── about.ts   (optional: author data)
```

## Step 1: Create About Data (Optional)

Create `src/lib/data/about.ts` with this **entire** contents:

```typescript
export interface TimelineItem {
  year: string;
  title: string;
  description: string;
}

export interface Credential {
  name: string;
  issuer: string;
}

export const timeline: TimelineItem[] = [
  { year: '2015', title: 'Goldman Sachs', description: 'Quantitative analyst. Built trading models and risk systems.' },
  { year: '2018', title: 'Simpler Trading', description: 'Lead educator. Taught technical analysis to 50K+ traders.' },
  { year: '2022', title: 'Trading Indicators', description: 'Founded. Built indicator suite for serious traders.' }
];

export const credentials: Credential[] = [
  { name: 'Series 7', issuer: 'FINRA' },
  { name: 'Technical Analysis Certification', issuer: 'CMT Association' },
  { name: 'Algo Trading', issuer: 'Coursera' }
];
```

### What Each Part Does

- `TimelineItem` — Year, title, description for each career step
- `Credential` — Certification name and issuing body
- Separating data from UI — Easier to update copy without touching components

## Step 2: Create AboutHero Component

Create `src/lib/components/AboutHero.svelte` with this **entire** contents:

```svelte
<script lang="ts">
  const headline = 'From Wall Street to Your Screen';
  const subhead = '20+ years turning market data into trading edge. Now building the indicators I wish I had.';
</script>

<section class="about-hero" aria-labelledby="about-heading">
  <div class="hero-content">
    <h1 id="about-heading">{headline}</h1>
    <p class="subhead">{subhead}</p>
  </div>
  <div class="hero-image">
    <!-- Placeholder for headshot; replace with real image in static/ -->
    <div class="placeholder" role="img" aria-label="Author headshot placeholder">
      <span>Photo</span>
    </div>
  </div>
</section>

<style>
  .about-hero {
    display: grid;
    grid-template-columns: 1fr 200px;
    gap: var(--space-12);
    align-items: center;
    padding: var(--space-12) var(--space-8);
    max-width: 900px;
    margin: 0 auto;
  }
  @media (max-width: 768px) {
    .about-hero {
      grid-template-columns: 1fr;
    }
    .hero-image { order: -1; }
  }
  h1 { margin-bottom: var(--space-4); }
  .subhead {
    color: var(--color-text-muted);
    font-size: var(--text-lg);
    line-height: 1.6;
  }
  .placeholder {
    width: 200px;
    height: 200px;
    background: var(--color-bg);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--color-text-muted);
  }
</style>
```

### What Each Part Does

- `aria-labelledby` — Links section to heading for screen readers
- Placeholder div — Replace with `<img src="/photo.jpg" alt="Billy — Trading Indicators founder" />` when you have a real image
- Responsive — On mobile, image appears above text

## Step 3: Create Timeline Component

Create `src/lib/components/Timeline.svelte` with this **entire** contents:

```svelte
<script lang="ts">
  import type { TimelineItem } from '$lib/data/about';
  import { timeline } from '$lib/data/about';
</script>

<section class="timeline-section" aria-labelledby="timeline-heading">
  <h2 id="timeline-heading">Experience</h2>
  <ol class="timeline-list">
    {#each timeline as item, i (item.year)}
      <li class="timeline-item">
        <span class="timeline-year" aria-hidden="true">{item.year}</span>
        <div class="timeline-content">
          <h3>{item.title}</h3>
          <p>{item.description}</p>
        </div>
      </li>
    {/each}
  </ol>
</section>

<style>
  .timeline-section {
    padding: var(--space-12) var(--space-8);
    max-width: 700px;
    margin: 0 auto;
  }
  h2 { margin-bottom: var(--space-8); }
  .timeline-list {
    list-style: none;
    padding: 0;
    margin: 0;
  }
  .timeline-item {
    display: grid;
    grid-template-columns: 80px 1fr;
    gap: var(--space-6);
    padding-bottom: var(--space-8);
    position: relative;
  }
  .timeline-item:not(:last-child)::after {
    content: '';
    position: absolute;
    left: 39px;
    top: 28px;
    bottom: 0;
    width: 2px;
    background: var(--color-primary);
    opacity: 0.3;
  }
  .timeline-year {
    font-weight: 700;
    color: var(--color-primary);
    font-size: var(--text-sm);
  }
  .timeline-content h3 {
    margin: 0 0 var(--space-2);
    font-size: var(--text-lg);
  }
  .timeline-content p {
    margin: 0;
    color: var(--color-text-muted);
    line-height: 1.5;
  }
</style>
```

### What Each Part Does

- `::after` pseudo-element — Vertical line connecting timeline items
- `position: relative` on item — So the line is positioned relative to each item
- `aria-hidden="true"` on year — Decorative; screen readers get content from the content div

## Step 4: Create CredentialsSection Component

Create `src/lib/components/CredentialsSection.svelte` with this **entire** contents:

```svelte
<script lang="ts">
  import { credentials } from '$lib/data/about';
</script>

<section class="credentials-section" aria-labelledby="credentials-heading">
  <h2 id="credentials-heading">Credentials & Affiliations</h2>
  <ul class="credentials-list">
    {#each credentials as cred (cred.name)}
      <li>
        <strong>{cred.name}</strong> — {cred.issuer}
      </li>
    {/each}
  </ul>
</section>

<style>
  .credentials-section {
    padding: var(--space-12) var(--space-8);
    max-width: 700px;
    margin: 0 auto;
  }
  h2 { margin-bottom: var(--space-6); }
  .credentials-list {
    list-style: none;
    padding: 0;
  }
  .credentials-list li {
    padding: var(--space-2) 0;
    border-bottom: 1px solid rgba(0, 0, 0, 0.06);
  }
</style>
```

### What Each Part Does

- Simple list — Certifications with issuer for credibility
- Semantic structure — `strong` for certification name, plain text for issuer

## Step 5: Create the About Page

Create or update `src/routes/about/+page.svelte` with this **entire** contents:

```svelte
<script lang="ts">
  import AboutHero from '$lib/components/AboutHero.svelte';
  import Timeline from '$lib/components/Timeline.svelte';
  import CredentialsSection from '$lib/components/CredentialsSection.svelte';
</script>

<main>
  <AboutHero />
  <Timeline />
  <CredentialsSection />
</main>
```

### What Each Part Does

- `main` — Semantic wrapper; one per page
- Order — Hero first (who), then Timeline (experience), then Credentials (proof)

## Step 6: Add Author Meta for E-E-A-T (SEO)

To strengthen E-E-A-T, add author metadata. We'll add this in the SEO lesson, but for now you can add a `title` in a `+page.ts`:

Create `src/routes/about/+page.ts`:

```typescript
export function load() {
  return {
    title: 'About — Trading Indicators',
    description: 'From Goldman Sachs to Simpler Trading. 20+ years building trading systems. Meet the team behind Trading Indicators.'
  };
}
```

We'll wire `title` and `description` into the document head in the SEO lesson. For now, the page is complete.

## Expected Output

- `/about` shows headline, subhead, timeline, and credentials
- Clean hierarchy: hero → experience → credentials

## Hands-On Checklist

1. [ ] Create `src/lib/data/about.ts` with timeline and credentials
2. [ ] Create `AboutHero.svelte` with headline and placeholder image
3. [ ] Create `Timeline.svelte` with vertical timeline layout
4. [ ] Create `CredentialsSection.svelte` with certification list
5. [ ] Create or update `about/+page.svelte` composing all sections
6. [ ] (Optional) Create `about/+page.ts` with title/description for SEO

## Git Checkpoint

```bash
git add src/lib/data/about.ts src/lib/components/AboutHero.svelte src/lib/components/Timeline.svelte src/lib/components/CredentialsSection.svelte src/routes/about
git commit -m "Add about page with hero, timeline, and credentials"
```

---

**Next up:** Contact Page—ContactForm, ContactInfo, server-side validation.
