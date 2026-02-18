---
title: Home Page — FAQ, Newsletter, and CTA
module: 7
order: 5
---

## Overview

Complete the home page with three sections: an FAQ accordion (click to expand/collapse), a newsletter signup form with server-side handling, and a final call-to-action section. Each builds on the patterns from Layout and Form Actions lessons.

## File Paths

```
src/lib/
├── data/
│   └── faq.ts
├── components/
│   ├── FAQ.svelte
│   ├── FAQItem.svelte
│   ├── NewsletterSignup.svelte
│   └── CTASection.svelte
src/routes/
├── +page.svelte         (update)
└── +page.server.ts     (create for newsletter action)
```

## Step 1: Create FAQ Data

Create `src/lib/data/faq.ts` with this **entire** contents:

```typescript
export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const faqData: FAQItem[] = [
  {
    id: '1',
    question: 'How do I install an indicator?',
    answer: 'Download the indicator file from your account dashboard after purchase. Import it into your trading platform (TradingView, MT4, etc.) following the included instructions. Most indicators are drag-and-drop or one-click install.'
  },
  {
    id: '2',
    question: 'Can I use indicators on multiple devices?',
    answer: 'Yes. Your license allows use on up to 3 devices. Log in to your dashboard to manage your active devices and regenerate license keys if needed.'
  },
  {
    id: '3',
    question: 'Do you offer refunds?',
    answer: 'We offer a 14-day money-back guarantee. If an indicator does not meet your expectations, contact support with your order ID for a full refund. No questions asked.'
  }
];
```

### What Each Part Does

- `FAQItem` — TypeScript interface so each question/answer has a consistent shape
- `id` — Unique key for the accordion (used for `aria-controls` and DOM identity)
- `question` / `answer` — The visible content; answer shows only when expanded

## Step 2: Create FAQItem Component (Accordion Item)

Create `src/lib/components/FAQItem.svelte` with this **entire** contents:

```svelte
<script lang="ts">
  import type { FAQItem } from '$lib/data/faq';

  let { item, isOpen = false, ontoggle }: { item: FAQItem; isOpen?: boolean; ontoggle?: () => void } = $props();
</script>

<div class="faq-item">
  <button
    type="button"
    class="faq-question"
    onclick={() => ontoggle?.()}
    aria-expanded={isOpen}
    aria-controls="faq-answer-{item.id}"
    id="faq-question-{item.id}"
  >
    <span>{item.question}</span>
    <span class="icon" aria-hidden="true">{isOpen ? '−' : '+'}</span>
  </button>
  <div
    id="faq-answer-{item.id}"
    class="faq-answer"
    role="region"
    aria-labelledby="faq-question-{item.id}"
    hidden={!isOpen}
  >
    <p>{item.answer}</p>
  </div>
</div>

<style>
  .faq-item {
    border-bottom: 1px solid rgba(0, 0, 0, 0.08);
  }
  .faq-question {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: var(--space-4) 0;
    background: none;
    border: none;
    font-size: var(--text-lg);
    font-weight: 600;
    text-align: left;
    cursor: pointer;
    color: var(--color-text);
  }
  .faq-question:hover {
    color: var(--color-primary);
  }
  .faq-question:focus-visible {
    outline: 2px solid var(--color-primary);
    outline-offset: 2px;
  }
  .icon {
    font-size: 1.25rem;
    color: var(--color-primary);
  }
  .faq-answer {
    padding-bottom: var(--space-4);
  }
  .faq-answer p {
    margin: 0;
    color: var(--color-text-muted);
    line-height: 1.6;
  }
</style>
```

### What Each Part Does

- `isOpen` — Boolean from parent; only one item open at a time (FAQ toggles via `setOpen`)
- `ontoggle` — Callback; when user clicks, parent's `setOpen(item.id)` runs
- `aria-expanded` — Screen readers announce "expanded" or "collapsed"
- `aria-controls` / `aria-labelledby` — Links button to its answer region for accessibility
- `hidden={!isOpen}` — Native HTML `hidden` attribute; no CSS animation for simplicity (you can add `transition:` later)
- `:focus-visible` — Visible focus ring for keyboard users; `:focus-visible` avoids focus ring on mouse click

## Step 3: Create FAQ Container Component

Create `src/lib/components/FAQ.svelte` with this **entire** contents:

```svelte
<script lang="ts">
  import FAQItem from './FAQItem.svelte';
  import { faqData } from '$lib/data/faq';

  let openId = $state<string | null>(null);

  function setOpen(id: string) {
    openId = openId === id ? null : id;
  }
</script>

<section class="faq-section" aria-labelledby="faq-heading">
  <h2 id="faq-heading">Frequently Asked Questions</h2>
  <div class="faq-list">
    {#each faqData as item (item.id)}
      <FAQItem
        {item}
        isOpen={openId === item.id}
        ontoggle={() => setOpen(item.id)}
      />
    {/each}
  </div>
</section>

<style>
  .faq-section {
    padding: var(--space-16) var(--space-8);
    max-width: 700px;
    margin: 0 auto;
  }
  h2 {
    text-align: center;
    margin-bottom: var(--space-12);
  }
</style>
```

### What Each Part Does

- `openId` — Tracks which FAQ item is expanded; `null` means all closed
- `setOpen(id)` — Toggles: if same id clicked again, close it; otherwise open the clicked one
- `(item.id)` in `{#each}` — Key block; helps Svelte track DOM identity when list changes

## Step 4: Create NewsletterSignup Component

Create `src/lib/components/NewsletterSignup.svelte` with this **entire** contents:

```svelte
<script lang="ts">
  import { page } from '$app/stores';
  import { enhance } from '$app/forms';

  let email = $state('');
</script>

<section class="newsletter-section" aria-labelledby="newsletter-heading">
  <h2 id="newsletter-heading">Stay in the Loop</h2>
  <p class="newsletter-desc">Get trading tips and new indicator releases. No spam.</p>

  <form
    method="POST"
    action="?/subscribe"
    use:enhance
    class="newsletter-form"
  >
    <label for="newsletter-email" class="sr-only">Email address</label>
    <input
      id="newsletter-email"
      type="email"
      name="email"
      placeholder="you@example.com"
      bind:value={email}
      required
      aria-describedby="newsletter-message"
    />
    <button type="submit">Subscribe</button>

    {#if $page.form?.type === 'success'}
      <p id="newsletter-message" class="message success">
        Thanks! Check your inbox to confirm.
      </p>
    {:else if $page.form?.type === 'failure' && $page.form.data?.error}
      <p id="newsletter-message" class="message error">
        {$page.form.data.error}
      </p>
    {:else}
      <p id="newsletter-message" class="message" aria-live="polite"></p>
    {/if}
  </form>
</section>

<style>
  .newsletter-section {
    padding: var(--space-16) var(--space-8);
    text-align: center;
    background: var(--color-bg);
  }
  h2 { margin-bottom: var(--space-2); }
  .newsletter-desc {
    color: var(--color-text-muted);
    margin-bottom: var(--space-6);
  }
  .newsletter-form {
    max-width: 400px;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    gap: var(--space-4);
  }
  .newsletter-form input {
    padding: var(--space-2) var(--space-4);
    border: 1px solid rgba(0, 0, 0, 0.2);
    border-radius: var(--radius-md);
  }
  .newsletter-form button {
    padding: var(--space-2) var(--space-6);
    background: var(--color-primary);
    color: white;
    border: none;
    border-radius: var(--radius-md);
    font-weight: 600;
    cursor: pointer;
  }
  .newsletter-form button:hover { opacity: 0.9; }
  .message { font-size: var(--text-sm); margin: 0; }
  .message.success { color: var(--color-primary); }
  .message.error { color: #dc2626; }
  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    border: 0;
  }
</style>
```

### What Each Part Does

- `action="?/subscribe"` — Invokes the named form action `subscribe` from `+page.server.ts`
- `use:enhance` — SvelteKit intercepts submit; no full page reload
- `$page.form` — Holds result: `{ type: 'success' | 'failure', data }` after submit
- `bind:value={email}` — Two-way binding; form resets via our logic (optional: reset on success)
- `.sr-only` — Visually hidden label for screen readers (accessibility)
- `aria-describedby` — Links input to the message so screen readers announce success/error

## Step 5: Create Form Action for Newsletter

Create `src/routes/+page.server.ts` with this **entire** contents:

```typescript
import { fail } from '@sveltejs/kit';

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export const actions = {
  subscribe: async ({ request }) => {
    const formData = await request.formData();
    const email = (formData.get('email') ?? '').toString().trim().toLowerCase();

    if (!email) {
      return fail(400, { error: 'Email is required.' });
    }
    if (!isValidEmail(email)) {
      return fail(400, { error: 'Please enter a valid email address.' });
    }

    // In production: call Mailchimp, ConvertKit, or your email API
    // await subscribeToNewsletter(email);
    console.log('Newsletter signup:', email);

    return { success: true };
  }
};
```

### What Each Part Does

- `subscribe` — Named action; form uses `action="?/subscribe"`
- `fail(400, { error })` — Returns validation error; `$page.form` gets `{ type: 'failure', data: { error } }`
- `isValidEmail` — Basic regex; in production use a library like `validator` or `zod`
- `console.log` — Placeholder; replace with real API call to your email provider

## Step 6: Create CTASection Component

Create `src/lib/components/CTASection.svelte` with this **entire** contents:

```svelte
<script lang="ts">
</script>

<section class="cta-section" aria-labelledby="cta-heading">
  <h2 id="cta-heading">Ready to Level Up Your Trading?</h2>
  <p class="cta-desc">
    Join thousands of traders using our indicators. Backtest, deploy, and trade with confidence.
  </p>
  <div class="cta-buttons">
    <a href="/indicators" class="btn btn-primary">Browse All Indicators</a>
    <a href="/contact" class="btn btn-secondary">Get in Touch</a>
  </div>
</section>

<style>
  .cta-section {
    padding: var(--space-16) var(--space-8);
    text-align: center;
  }
  h2 { margin-bottom: var(--space-4); }
  .cta-desc {
    color: var(--color-text-muted);
    max-width: 500px;
    margin: 0 auto var(--space-8);
  }
  .cta-buttons {
    display: flex;
    gap: var(--space-4);
    justify-content: center;
    flex-wrap: wrap;
  }
  .btn {
    padding: var(--space-2) var(--space-6);
    border-radius: var(--radius-md);
    font-weight: 600;
    text-decoration: none;
    transition: opacity 0.2s;
  }
  .btn:hover { opacity: 0.9; }
  .btn-primary { background: var(--color-primary); color: white; }
  .btn-secondary { border: 2px solid var(--color-primary); color: var(--color-primary); }
</style>
```

### What Each Part Does

- Final CTA — Strong closing section before footer
- Same button styles as Hero — Reuses design tokens for consistency

## Step 7: Add All Sections to Home Page

Update `src/routes/+page.svelte` to include FAQ, NewsletterSignup, and CTASection:

```svelte
<script lang="ts">
  import Hero from '$lib/components/Hero.svelte';
  import FeaturesGrid from '$lib/components/FeaturesGrid.svelte';
  import Testimonials from '$lib/components/Testimonials.svelte';
  import FAQ from '$lib/components/FAQ.svelte';
  import NewsletterSignup from '$lib/components/NewsletterSignup.svelte';
  import CTASection from '$lib/components/CTASection.svelte';
</script>

<Hero />
<FeaturesGrid />
<Testimonials />
<FAQ />
<NewsletterSignup />
<CTASection />
```

### Order of Sections

1. **Hero** — First impression
2. **FeaturesGrid** — Product preview
3. **Testimonials** — Social proof
4. **FAQ** — Answer objections
5. **NewsletterSignup** — Capture leads
6. **CTASection** — Final push to convert

## Expected Output

- FAQ: Click a question to expand; click again (or another) to collapse
- Newsletter: Enter email, click Subscribe; see success or error message
- CTA: Buttons link to `/indicators` and `/contact`

## Hands-On Checklist

1. [ ] Create `src/lib/data/faq.ts` with FAQItem type and faqData
2. [ ] Create `FAQItem.svelte` with accordion behavior and ARIA attributes
3. [ ] Create `FAQ.svelte` with openId state and setOpen
4. [ ] Create `NewsletterSignup.svelte` with form and $page.form handling
5. [ ] Create `src/routes/+page.server.ts` with subscribe action
6. [ ] Create `CTASection.svelte` with headline and buttons
7. [ ] Update `+page.svelte` with all six sections
8. [ ] Test FAQ expand/collapse, newsletter submit, and CTA links

## Git Checkpoint

```bash
git add src/lib/data/faq.ts src/lib/components/FAQ.svelte src/lib/components/FAQItem.svelte src/lib/components/NewsletterSignup.svelte src/lib/components/CTASection.svelte src/routes/+page.svelte src/routes/+page.server.ts
git commit -m "Add FAQ accordion, newsletter signup, and CTA section"
```

---

**Next up:** Indicators Page—filterable list, IndicatorDetailCard, category filters.
</think>
Revising the FAQ to use the simpler callback pattern.
<｜tool▁calls▁begin｜><｜tool▁call▁begin｜>
StrReplace