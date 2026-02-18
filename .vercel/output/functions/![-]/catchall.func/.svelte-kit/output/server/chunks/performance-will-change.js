const performanceWillChange = '---\ntitle: Performance: will-change and contain\nmodule: 22\norder: 4\nconcepts:\n  - will-change: transform\n  - contain: layout paint\n  - Lighthouse audit\n---\n\n## Key Concepts\n\n- **will-change** — Hints to browser for optimization (use sparingly)\n- **contain** — Isolates layout/paint for animations\n\n## Step 1: Add CSS\n\nAdd `contain` and `will-change` to animated sections. Run Lighthouse; target 90+ performance.\n\n## Expected Output\n\n- Better animation performance; Lighthouse score improved\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m "Add performance CSS for animations"\n```\n';
export {
  performanceWillChange as default
};
