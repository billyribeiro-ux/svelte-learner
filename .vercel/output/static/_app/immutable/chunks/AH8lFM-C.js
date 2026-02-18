const n=`---
title: Performance and Final Polish
---

## Image Optimization

- WebP format where supported
- \`loading="lazy"\` for below-fold images
- Appropriate \`width\` and \`height\` to prevent layout shift

## Font Loading

Use \`font-display: swap\` to avoid invisible text.

## Lighthouse Audit

Run Lighthouse in Chrome DevTools. Target 90+ for Performance, Accessibility, Best Practices, SEO.

## Code Cleanup

- Remove unused imports and components
- Consolidate shared styles
- Check bundle size

## Responsive Check

Test at 320px, 768px, 1024px, 1280px. Verify touch targets (min 44x44px).
`;export{n as default};
