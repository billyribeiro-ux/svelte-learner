---
title: Performance and Final Polish
module: 7
order: 12
---

## Overview

Optimize images, fonts, and bundle size. Run a Lighthouse audit and fix issues. Add responsive checks and final cleanup. Each step includes **concrete code** you can add or change.

## Step 1: Image Optimization

### Lazy Loading

For images below the fold, add `loading="lazy"` so the browser defers loading until they're near the viewport:

```svelte
<img
  src="/photo.jpg"
  alt="Trading desk setup"
  loading="lazy"
  width="800"
  height="600"
/>
```

### What Each Part Does

- `loading="lazy"` — Native browser lazy loading; no JavaScript needed
- `width` and `height` — Prevent layout shift (CLS); browser reserves space before image loads

### WebP and Responsive Images

For photos, use `<picture>` to serve WebP when supported:

```svelte
<picture>
  <source type="image/webp" srcset="/photo.webp" />
  <img
    src="/photo.jpg"
    alt="Trading desk"
    loading="lazy"
    width="800"
    height="600"
  />
</picture>
```

### Placeholder in AboutHero

If you added a real image to `AboutHero.svelte`, update it:

```svelte
<img
  src="/billy-headshot.jpg"
  alt="Billy — founder of Trading Indicators"
  width="200"
  height="200"
  loading="eager"
/>
```

Use `loading="eager"` for above-the-fold images (like the hero) so they load immediately.

## Step 2: Font Loading

If you use a custom font (e.g. Google Fonts), add `font-display: swap` to avoid invisible text:

In `src/app.html`, if you have a font link:

```html
<link
  rel="preconnect"
  href="https://fonts.googleapis.com"
/>
<link
  rel="stylesheet"
  href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap"
/>
```

The `display=swap` parameter tells the browser to show fallback text immediately, then swap to the custom font when ready.

For local fonts in CSS:

```css
@font-face {
  font-family: 'MyFont';
  src: url('/fonts/MyFont.woff2') format('woff2');
  font-display: swap;
}
```

## Step 3: Lighthouse Audit

1. Open Chrome DevTools (F12)
2. Go to the **Lighthouse** tab
3. Select **Performance**, **Accessibility**, **Best Practices**, **SEO**
4. Click **Analyze page load**

### Target Scores

- Performance: 90+
- Accessibility: 90+
- Best Practices: 90+
- SEO: 90+

### Common Fixes from Lighthouse

| Issue | Fix |
|-------|-----|
| "Image elements do not have explicit width and height" | Add `width` and `height` to all `<img>` |
| "Links are not crawlable" | Ensure links use `<a href>`; avoid `onclick` for navigation |
| "Document does not have a meta description" | Add SEO component (previous lesson) |
| "Form elements do not have associated labels" | Add `<label for="id">` |
| "Cumulative Layout Shift" | Add width/height to images; avoid inserting content above existing content |

## Step 4: Remove Unused Code

Search for unused imports:

```bash
# In your project root
pnpm run build
```

Fix any unused import warnings. Remove components or routes you're not using.

## Step 5: Responsive Check

Test at these breakpoints:

- 320px (small phone)
- 768px (tablet)
- 1024px (laptop)
- 1280px (desktop)

Verify:

- Touch targets are at least 44×44px
- Text is readable without zooming
- No horizontal scroll

Add a minimum touch target in CSS if needed:

```css
button, a[href] {
  min-height: 44px;
  min-width: 44px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
```

Adjust for icon-only buttons (e.g. mobile menu close).

## Step 6: Bundle Size (Optional)

Check your build output:

```bash
pnpm run build
```

Look at the size of `*.js` and `*.css` chunks. If a dependency is large, consider:

- Dynamic imports for rarely-used code
- Replacing heavy libraries with lighter alternatives

For a marketing site, SvelteKit's output is typically small; this step is optional.

## Hands-On Checklist

1. [ ] Add `loading="lazy"`, `width`, `height` to below-fold images
2. [ ] Add `font-display: swap` if using custom fonts
3. [ ] Run Lighthouse; fix reported issues
4. [ ] Remove unused imports
5. [ ] Test at 320px, 768px, 1024px, 1280px
6. [ ] Ensure touch targets are 44×44px minimum

## Git Checkpoint

```bash
git add .
git commit -m "Performance: lazy loading, font-display, Lighthouse fixes"
```

---

**Next up:** Deployment—Vercel or Cloudflare Pages.
