const n=`---
title: Accessibility Audit and Polish
---

## Keyboard Navigation

- All interactive elements focusable
- Logical tab order
- Visible focus styles (\`:focus-visible\`)

## ARIA

- \`aria-label\` on icon-only buttons
- \`aria-expanded\` on accordions
- \`aria-current="page"\` on active nav links

## Screen Reader Testing

Use VoiceOver (Mac) or NVDA (Windows) to test. Ensure content is announced correctly.

## Color Contrast

Verify text meets WCAG AA (4.5:1 for normal text). Use tools like WebAIM Contrast Checker.

## Reduced Motion

Respect \`prefers-reduced-motion: reduce\` for GSAP and CSS animations.

## Skip-to-Content Link

Already in layout—ensures keyboard users can skip nav.
`;export{n as default};
