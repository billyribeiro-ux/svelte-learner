const stateDrivenModelUpdates = '---\ntitle: $state-Driven Model Updates\nmodule: 25\norder: 6\nconcepts:\n  - Switch model when variant changes\n  - $effect for load and cleanup\n---\n\n## Key Concepts\n\n- **Variant switch** — Different trim loads different GLB\n- **$effect** — When variantId changes, load new model; return teardown to dispose old\n\n## Step 1: Reactive Model Loading\n\nProductModel watches variantId. When it changes, load new GLB; dispose previous in teardown.\n\n## Expected Output\n\n- Changing trim loads and displays new model\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m "Add $state-driven model updates"\n```\n';
export {
  stateDrivenModelUpdates as default
};
