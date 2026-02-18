const derivedCascadingOptions = '---\ntitle: $derived for Cascading Options\nmodule: 27\norder: 1\nconcepts:\n  - $derived availableColors from trim\n  - Cascading: trim unlocks colors\n---\n\n## Key Concepts\n\n- **$derived** — availableColors = f(trim); when trim changes, colors update\n- **config.svelte.ts** — $state for trim, color; $derived for available options\n\n## Step 1: Config Store\n\nCreate store with $state trim, color; $derived availableColors, availableOptions based on trim.\n\n## Expected Output\n\n- Selecting trim updates available colors\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m "Add $derived cascading options"\n```\n';
export {
  derivedCascadingOptions as default
};
