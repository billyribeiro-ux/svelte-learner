const performance = '---\ntitle: Performance and Final Polish\n---\n\n## Image Optimization\n\n- WebP format where supported\n- `loading="lazy"` for below-fold images\n- Appropriate `width` and `height` to prevent layout shift\n\n## Font Loading\n\nUse `font-display: swap` to avoid invisible text.\n\n## Lighthouse Audit\n\nRun Lighthouse in Chrome DevTools. Target 90+ for Performance, Accessibility, Best Practices, SEO.\n\n## Code Cleanup\n\n- Remove unused imports and components\n- Consolidate shared styles\n- Check bundle size\n\n## Responsive Check\n\nTest at 320px, 768px, 1024px, 1280px. Verify touch targets (min 44x44px).\n';
export {
  performance as default
};
