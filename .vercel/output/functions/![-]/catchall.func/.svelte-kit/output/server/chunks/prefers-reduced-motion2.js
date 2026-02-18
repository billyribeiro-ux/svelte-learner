const prefersReducedMotion = '---\ntitle: prefers-reduced-motion\nmodule: 16\norder: 4\nconcepts:\n  - @media (prefers-reduced-motion: reduce)\n  - Disable or simplify animations\n  - Accessibility\n---\n\n## Key Concepts\n\n- **User preference** — OS setting for reduced motion\n- **Vestibular** — Some users get motion sickness\n- **Respect** — animation: none or very short duration when reduce\n\n## Hands-On\n\nWrap transition CSS in no-preference media query. For reduce, set animation: none or 0.01s. Test in OS settings.\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m "Respect prefers-reduced-motion"\n```\n';
export {
  prefersReducedMotion as default
};
