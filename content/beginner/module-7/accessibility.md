---
title: Accessibility Audit and Polish
module: 7
order: 11
---

## Overview

Audit the site for accessibility: keyboard navigation, ARIA attributes, focus styles, color contrast, and reduced motion. Each step includes **concrete code** to add or change in your existing components.

## Why Accessibility Matters

- **Moral** — Everyone should be able to use your site
- **Legal** — Many jurisdictions require reasonable accessibility (ADA, EU accessibility act)
- **SEO** — Google uses accessibility signals; semantic HTML helps both

## Step 1: Skip-to-Content Link

Add a skip link so keyboard users can bypass the navigation. Update `src/routes/+layout.svelte`—add this **before** your Header:

```svelte
<a href="#main" class="skip-link">Skip to main content</a>
<Header />
<main id="main">
  {@render children()}
</main>
```

Add to your global CSS (`src/app.css`):

```css
.skip-link {
  position: absolute;
  top: -100px;
  left: var(--space-4);
  padding: var(--space-2) var(--space-4);
  background: var(--color-primary);
  color: white;
  text-decoration: none;
  border-radius: var(--radius-md);
  z-index: 9999;
  transition: top 0.2s;
}
.skip-link:focus {
  top: var(--space-4);
}
```

### What Each Part Does

- `top: -100px` — Off-screen until focused
- `:focus` — When user tabs to it, it moves into view
- `id="main"` — Target for the skip link; ensure your `<main>` has this

## Step 2: Visible Focus Styles

Add `:focus-visible` to interactive elements so keyboard users see where focus is. Add to `src/app.css`:

```css
/* Global focus styles for keyboard users */
a:focus-visible,
button:focus-visible,
input:focus-visible,
textarea:focus-visible,
select:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}
```

### What Each Part Does

- `:focus-visible` — Only shows outline when focus came from keyboard (not mouse click)
- `outline-offset` — Space between element and outline for visibility

## Step 3: Mobile Menu Toggle — ARIA and Focus

Update `src/lib/components/Header.svelte`. The mobile toggle button should have:

```svelte
<button
  class="mobile-toggle"
  aria-label="Toggle menu"
  aria-expanded={menuOpen}
  aria-controls="mobile-menu"
  onclick={() => (menuOpen = !menuOpen)}
>
  {menuOpen ? '×' : '☰'}
</button>
```

And in `MobileMenu.svelte`, add `id="mobile-menu"` to the menu container:

```svelte
<div class="mobile-menu" id="mobile-menu" role="dialog" aria-label="Mobile menu">
```

### What Each Part Does

- `aria-expanded` — Screen readers announce "expanded" or "collapsed"
- `aria-controls` — Links button to the element it controls
- `role="dialog"` — Treats the overlay as a modal dialog for screen readers

## Step 4: Active Nav Link — aria-current

Update `src/lib/components/Nav.svelte`. On the active link, add `aria-current="page"`:

```svelte
<a
  href={link.href}
  class="nav-link"
  class:active={$page.url.pathname === link.href || (link.href !== '/' && $page.url.pathname.startsWith(link.href))}
  aria-current={$page.url.pathname === link.href ? 'page' : undefined}
>
  {link.label}
</a>
```

### What Each Part Does

- `aria-current="page"` — Screen readers announce "Current page, Home" (or whatever the link text is)

## Step 5: FAQ Accordion — aria-expanded (Already Done)

If you built `FAQItem.svelte` in the FAQ lesson, you already have `aria-expanded` and `aria-controls`. Verify they're present:

```svelte
<button
  aria-expanded={isOpen}
  aria-controls="faq-answer-{item.id}"
  ...
>
```

## Step 6: Color Contrast

Check that text meets WCAG AA (4.5:1 for normal text, 3:1 for large text). Your design tokens should already be readable. If you use custom colors, verify with [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/).

Example: ensure `--color-text` on `--color-bg` passes. If you have muted text (`--color-text-muted`), ensure it's at least 4.5:1 on the background.

Add to `app.css` if needed:

```css
/* Ensure sufficient contrast for body text */
body {
  color: var(--color-text);
  background: var(--color-bg);
}
```

## Step 7: Reduced Motion

Respect `prefers-reduced-motion: reduce` for users who prefer less animation. Add to `src/app.css`:

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

### What Each Part Does

- `prefers-reduced-motion: reduce` — User has set this in OS accessibility settings
- Override — Effectively disables animations and transitions for those users

For GSAP animations in `Hero.svelte`, you can gate them:

```svelte
<script lang="ts">
  import { onMount } from 'svelte';
  import gsap from 'gsap';

  onMount(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // ... your GSAP timeline
  });
</script>
```

## Step 8: Image Alt Text

For every `<img>`, include meaningful `alt` text. If the image is decorative, use `alt=""`.

```svelte
<img src="/photo.jpg" alt="Billy — founder of Trading Indicators, at trading desk" />
```

## Step 9: Form Labels (Already Done)

If you built `ContactForm.svelte` and `NewsletterSignup.svelte` with proper `<label for="...">`, you're good. Ensure every input has an associated label.

## Hands-On Checklist

1. [ ] Add skip-to-content link and `#main` to layout
2. [ ] Add `:focus-visible` styles to app.css
3. [ ] Add `aria-expanded`, `aria-controls` to mobile menu toggle
4. [ ] Add `aria-current="page"` to active nav link
5. [ ] Verify FAQ accordion has ARIA attributes
6. [ ] Add `prefers-reduced-motion` override to app.css
7. [ ] Gate GSAP in Hero (optional)
8. [ ] Audit all images for alt text

## Git Checkpoint

```bash
git add src/app.css src/routes/+layout.svelte src/lib/components/Header.svelte src/lib/components/Nav.svelte src/lib/components/MobileMenu.svelte src/lib/components/Hero.svelte
git commit -m "Accessibility: skip link, focus styles, ARIA, reduced motion"
```

---

**Next up:** Performance and Final Polish—images, fonts, Lighthouse.
