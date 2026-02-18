const reducedMotionFallbacks = '---\ntitle: Reduced-Motion Fallbacks\nmodule: 28\norder: 2\nconcepts:\n  - prefersReducedMotion()\n  - Skip or simplify GSAP\n---\n\n## Key Concepts\n\n- **matchMedia** — Check (prefers-reduced-motion: reduce)\n- **Skip** — Don\'t run camera/object animations; use instant jump\n\n## Step 1: motion.ts\n\nCreate prefersReducedMotion(). Wrap GSAP in check.\n\n## Expected Output\n\n- Reduced motion disables animations\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m "Add reduced-motion fallbacks"\n```\n';
export {
  reducedMotionFallbacks as default
};
