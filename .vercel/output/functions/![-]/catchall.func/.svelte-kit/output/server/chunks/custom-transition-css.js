const customTransitionCss = '---\ntitle: Custom Transition CSS\nmodule: 16\norder: 2\nconcepts:\n  - ::view-transition-old(root)\n  - ::view-transition-new(root)\n  - Keyframes, custom animations\n---\n\n## Key Concepts\n\n- **Pseudo-elements** — Browser creates old/new snapshots\n- **Style** — Fade, slide, scale with @keyframes\n- **Duration** — e.g. 300ms\n\n## Hands-On\n\nAdd global CSS for view-transition pseudo-elements. Custom keyframes. Try slide or fade.\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m "Customize view transition animations"\n```\n';
export {
  customTransitionCss as default
};
