# Beginner Course — End-to-End Investigation Findings

**Date:** February 18, 2026  
**Scope:** Beginner phase curriculum, lesson content, project scaffold, and course page implementation

---

## Executive Summary

The beginner course has **inconsistent depth** across lessons. Some lessons (setup-architecture, layout-navigation, hero-intro, features-showcase, indicators-page) follow the stated pedagogical principle: *"Every file is provided. Every step is explained."* Others (about-page, contact-page, seo-meta, faq-newsletter-cta, indicator-detail, accessibility, performance, deployment) are **outline-only**—bullet points and component names without full code or step-by-step implementation.

**Key finding:** The project scaffold (`trading-indicators-site`) is minimal. It lacks routes and components that the curriculum specifies. Students following "fluff" lessons have no code to copy-paste and no clear path to build what the curriculum promises.

---

## 1. Lesson Content Quality Matrix

### 1.1 Lessons with Full Step-by-Step Code (Good)

| Lesson | File | Quality | Notes |
|--------|------|---------|-------|
| setup-architecture | setup-architecture.md | ✅ Complete | Full `app.css`, types, indicators data. Step-by-step. |
| layout-navigation | layout-navigation.md | ✅ Complete | Full Logo, Nav, MobileMenu, Header, Footer, layout. |
| hero-intro | hero-intro.md | ✅ Complete | Full Hero, StatsBar, GSAP. |
| features-showcase | features-showcase.md | ✅ Complete | Full IndicatorCard, FeaturesGrid, Testimonials. |
| indicators-page | indicators-page.md | ✅ Complete | Full IndicatorDetailCard, +page.svelte, filters. |
| your-first-html-page | your-first-html-page.md | ✅ Complete | Full index.html, explanations. |
| loading-data | loading-data.md | ✅ Complete | Full load examples, params, url. |
| form-actions | form-actions.md | ✅ Complete | Full actions, use:enhance, validation. |
| project-structure | project-structure.md | ✅ Complete | File tree, +page, +layout examples. |

### 1.2 Lessons Rewritten (Feb 2026) — Now Have Full Step-by-Step Code

| Lesson | File | Status |
|--------|------|--------|
| **faq-newsletter-cta** | faq-newsletter-cta.md | ✅ Full code: faq.ts, FAQItem, FAQ, NewsletterSignup, CTASection, +page.server.ts |
| **indicator-detail** | indicator-detail.md | ✅ Full code: helpers, load, PricingCard, RelatedIndicators, IndicatorDetail, [slug]/+page |
| **about-page** | about-page.md | ✅ Full code: about.ts, AboutHero, Timeline, CredentialsSection, +page |
| **contact-page** | contact-page.md | ✅ Full code: validation.ts, ContactForm, ContactInfo, +page.server.ts, +page |
| **seo-meta** | seo-meta.md | ✅ Full code: SEO.svelte, sitemap.xml/+server.ts, robots.txt/+server.ts |
| **accessibility** | accessibility.md | ✅ Concrete code: skip link, :focus-visible, ARIA, reduced motion |
| **performance** | performance.md | ✅ Concrete code: lazy loading, font-display, Lighthouse table |
| **deployment** | deployment.md | ✅ Full svelte.config.js, Vercel and Cloudflare step-by-step |

---

## 2. Curriculum vs. Content vs. Project Mismatches

### 2.1 Curriculum Promises (from svelte-course-curriculum-beginner.md)

**7.8 About Page:**
- `src/routes/about/+page.svelte`
- `src/lib/components/AboutHero.svelte`
- `src/lib/components/Timeline.svelte`
- `src/lib/components/CredentialsSection.svelte`

**7.9 Contact Page:**
- `src/routes/contact/+page.svelte`
- `src/routes/contact/+page.server.ts`
- `src/lib/components/ContactForm.svelte`
- `src/lib/components/ContactInfo.svelte`
- `src/lib/utils/validation.ts`

**7.10 SEO:**
- `src/lib/components/SEO.svelte`
- `src/routes/sitemap.xml/+server.ts`
- `src/routes/robots.txt/+server.ts`

### 2.2 What the Lesson Content Provides

| Curriculum item | Lesson provides |
|-----------------|-----------------|
| AboutHero, Timeline, CredentialsSection | Component names only. No code. |
| ContactForm, ContactInfo, validation | Skeleton action. No component code. |
| SEO, sitemap, robots | Names only. No implementation. |

### 2.3 What the Project Scaffold Contains

**Existing routes:**
- `src/routes/+page.svelte` (home — basic, not full Hero/Features/Testimonials)
- `src/routes/+layout.svelte` (basic layout, no Header/Footer)
- `src/routes/about/+page.svelte` (placeholder: "students build this")

**Missing from scaffold:**
- `/contact`
- `/indicators`
- `/indicators/[slug]`
- `src/lib/components/` (Header, Nav, Footer, Hero, etc.)

The scaffold is intentionally minimal. The issue: lessons 7.8–7.12 do not provide the code to build what's missing.

---

## 3. Missing Lessons (Curriculum vs. Content Files)

| Module | Curriculum Slug | Content File Exists? |
|--------|-----------------|----------------------|
| 3 (JavaScript) | control-flow | ❌ No |
| 3 (JavaScript) | functions | ❌ No |

These show "This lesson is coming soon" on the course page.

---

## 4. Module 7 Lesson-by-Lesson Gap Analysis

| Order | Lesson | Curriculum 7.x | Content Quality | Action Needed |
|-------|--------|-----------------|-----------------|---------------|
| 1 | setup-architecture | 7.1 | ✅ Good | None |
| 2 | layout-navigation | 7.2 | ✅ Good | None |
| 3 | hero-intro | 7.3 | ✅ Good | None |
| 4 | features-showcase | 7.4 | ✅ Good | None |
| 5 | faq-newsletter-cta | 7.5 | ❌ Fluff | **Rewrite:** FAQ.svelte, FAQItem.svelte, NewsletterSignup.svelte, CTASection.svelte, api/newsletter/+server.ts — full code |
| 6 | indicators-page | 7.6 | ✅ Good | None |
| 7 | indicator-detail | 7.7 | ❌ Fluff | **Rewrite:** [slug]/+page.svelte, +page.ts, IndicatorDetail, RelatedIndicators, PricingCard — full code |
| 8 | about-page | 7.8 | ❌ Fluff | **Rewrite:** AboutHero, Timeline, CredentialsSection, about/+page.svelte — full code |
| 9 | contact-page | 7.9 | ❌ Fluff | **Rewrite:** ContactForm, ContactInfo, +page.server.ts, validation — full code |
| 10 | seo-meta | 7.10 | ❌ Fluff | **Rewrite:** SEO.svelte, sitemap.xml/+server.ts, robots.txt/+server.ts — full code |
| 11 | accessibility | 7.11 | ❌ Checklist only | **Rewrite:** Concrete edits to existing components (aria-label, :focus-visible, aria-expanded, etc.) |
| 12 | performance | 7.12 | ❌ Checklist only | **Expand:** Image optimization code, font-display, Lighthouse steps with before/after |
| 13 | deployment | 7.13 | ⚠️ Minimal | **Expand:** Full svelte.config.js adapter example, Vercel/Cloudflare step-by-step |

---

## 5. Pedagogical Principle Violations

From the curriculum document:

> **"Copy-paste friendly — Every code block is complete and runnable, never partial snippets"**

Violations: about-page, contact-page, seo-meta, faq-newsletter-cta, indicator-detail.

> **"Progressive complexity — Each lesson builds exactly on what came before, no leaps"**

Violations: faq-newsletter-cta assumes NewsletterSignup and form action but doesn't show how. contact-page references validation but doesn't define it.

> **"No assumed knowledge — If a concept hasn't been taught yet, it doesn't appear without explanation"**

Violations: SEO lesson references JSON-LD, E-E-A-T without showing implementation. Contact form references "honeypot" without code.

---

## 6. Recommendations

### 6.1 Priority 1 — Rewrite Fluff Lessons (Module 7)

For each of: **about-page**, **contact-page**, **seo-meta**, **faq-newsletter-cta**, **indicator-detail**:

1. **Add full file contents** — Every component and route file with complete, copy-pasteable code.
2. **Step-by-step sequence** — "Step 1: Create X. Paste this. Step 2: Create Y. Paste this."
3. **"What each part does"** — Brief explanation for non-obvious code.
4. **Expected output** — What the student should see (screenshot or description).
5. **Git checkpoint** — Explicit `git add` and `git commit` commands.

Use **layout-navigation.md** and **setup-architecture.md** as the reference format.

### 6.2 Priority 2 — Expand Checklist Lessons

- **accessibility** — Add specific code edits (e.g. add `aria-label` to mobile toggle, `aria-expanded` to FAQ items).
- **performance** — Add `loading="lazy"`, `width`/`height` on images, font-display snippet.
- **deployment** — Add full `svelte.config.js` with adapter, and platform-specific steps.

### 6.3 Priority 3 — Add Missing Module 3 Lessons

Create `control-flow.md` and `functions.md` in `content/beginner/module-3/` so curriculum and content align.

### 6.4 Project Scaffold Strategy

Two options:

- **A) Keep scaffold minimal** — Students build from scratch following lessons. Requires all lessons to have full code.
- **B) Update scaffold progressively** — After each Module 7 lesson, scaffold reflects that lesson's state. Lessons become "here's what we're adding" rather than "build from zero."

Recommendation: **A** — Keep scaffold minimal but ensure every lesson has full code. The curriculum states "guided build"; students should be able to reach the end state by following lessons only.

---

## 7. File-Level Checklist for Rewrites

### about-page.md (target)

- [ ] `src/lib/components/AboutHero.svelte` — full code
- [ ] `src/lib/components/Timeline.svelte` — full code
- [ ] `src/lib/components/CredentialsSection.svelte` — full code
- [ ] `src/routes/about/+page.svelte` — full code composing above
- [ ] Step order, explanations, git checkpoint

### contact-page.md (target)

- [ ] `src/lib/utils/validation.ts` — validation helpers
- [ ] `src/lib/components/ContactForm.svelte` — full form with honeypot
- [ ] `src/lib/components/ContactInfo.svelte` — sidebar
- [ ] `src/routes/contact/+page.svelte` — compose + form action
- [ ] `src/routes/contact/+page.server.ts` — full action with validation
- [ ] Step order, explanations, git checkpoint

### seo-meta.md (target)

- [ ] `src/lib/components/SEO.svelte` — props: title, description, image, canonical
- [ ] `src/routes/sitemap.xml/+server.ts` — full implementation
- [ ] `src/routes/robots.txt/+server.ts` — full implementation
- [ ] Example: add SEO to +layout.svelte or +page.svelte
- [ ] JSON-LD example (Organization schema)
- [ ] Step order, explanations, git checkpoint

### faq-newsletter-cta.md (target)

- [ ] `src/lib/data/faq.ts` — FAQ data
- [ ] `src/lib/components/FAQ.svelte` — full code
- [ ] `src/lib/components/FAQItem.svelte` — accordion with $state
- [ ] `src/lib/components/NewsletterSignup.svelte` — form + use:enhance
- [ ] `src/lib/components/CTASection.svelte` — final CTA
- [ ] `src/routes/api/newsletter/+server.ts` — or form action in +page.server.ts
- [ ] Update `+page.svelte` to include all three sections
- [ ] Step order, explanations, git checkpoint

### indicator-detail.md (target)

- [ ] `src/routes/indicators/[slug]/+page.ts` — load, getIndicatorBySlug, error(404)
- [ ] `src/routes/indicators/[slug]/+page.svelte` — full page
- [ ] `src/lib/components/IndicatorDetail.svelte` — full code
- [ ] `src/lib/components/RelatedIndicators.svelte` — full code
- [ ] `src/lib/components/PricingCard.svelte` — full code
- [ ] Helper: getIndicatorBySlug, getRelatedIndicators
- [ ] Step order, explanations, git checkpoint

---

## 8. Summary Table

| Category | Count | Status |
|----------|-------|--------|
| Module 7 lessons with full code | 5 | setup, layout, hero, features, indicators |
| Module 7 lessons that are fluff | 8 | faq, indicator-detail, about, contact, seo, a11y, perf, deployment |
| Missing curriculum content (Module 3) | 2 | control-flow, functions |
| Project routes missing | 3+ | contact, indicators, indicators/[slug] |

**Estimated effort:** 8 lesson rewrites + 2 new lessons ≈ 10 content files to create or substantially expand.
