const accessibility = '---\ntitle: Accessibility Audit and Polish\n---\n\n## Keyboard Navigation\n\n- All interactive elements focusable\n- Logical tab order\n- Visible focus styles (`:focus-visible`)\n\n## ARIA\n\n- `aria-label` on icon-only buttons\n- `aria-expanded` on accordions\n- `aria-current="page"` on active nav links\n\n## Screen Reader Testing\n\nUse VoiceOver (Mac) or NVDA (Windows) to test. Ensure content is announced correctly.\n\n## Color Contrast\n\nVerify text meets WCAG AA (4.5:1 for normal text). Use tools like WebAIM Contrast Checker.\n\n## Reduced Motion\n\nRespect `prefers-reduced-motion: reduce` for GSAP and CSS animations.\n\n## Skip-to-Content Link\n\nAlready in layout—ensures keyboard users can skip nav.\n';
export {
  accessibility as default
};
