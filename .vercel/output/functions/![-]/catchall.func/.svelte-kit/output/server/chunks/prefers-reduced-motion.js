const prefersReducedMotion = "---\ntitle: prefers-reduced-motion\nmodule: 22\norder: 3\nconcepts:\n  - matchMedia('(prefers-reduced-motion: reduce)')\n  - Skip or simplify animations\n---\n\n## Key Concepts\n\n- **Accessibility** — Users can set OS preference for reduced motion\n- **Check before animating** — If true, skip GSAP or use instant transitions\n\n## Step 1: motion.ts\n\nCreate `prefersReducedMotion()` helper. Use in AnimatedSection and Chart3D: if true, don't run GSAP.\n\n## Expected Output\n\n- With reduced motion on, animations are skipped or instant\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m \"Add prefers-reduced-motion support\"\n```\n";
export {
  prefersReducedMotion as default
};
