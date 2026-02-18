const lighthouseBundleSplitting = '---\ntitle: Lighthouse Audit and Bundle Splitting\nmodule: 28\norder: 4\nconcepts:\n  - Lazy load Scene3D\n  - Code splitting\n  - Target 90+ performance\n---\n\n## Key Concepts\n\n- **Lazy load** — Dynamic import for Scene3D; reduces initial bundle\n- **Lighthouse** — Audit; fix performance issues\n\n## Step 1: Lazy Load and Audit\n\nUse {#await import(...)} for Scene3D. Run Lighthouse; document fixes.\n\n## Expected Output\n\n- Lighthouse performance 90+\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m "Add lazy load and bundle splitting"\n```\n';
export {
  lighthouseBundleSplitting as default
};
