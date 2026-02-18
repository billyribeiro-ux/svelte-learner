const transitionsFlyFade = '---\ntitle: transition:fly and transition:fade\nmodule: 20\norder: 3\nconcepts:\n  - transition:fly from svelte/transition\n  - transition:fade\n  - {#if} blocks trigger transitions\n---\n\n## Key Concepts\n\n- **transition:fly** — Element flies in/out (e.g. from top)\n- **transition:fade** — Opacity fade\n\n## Step 1: Toast and Modal\n\nCreate Toast with `transition:fly`; Modal overlay with `transition:fade`. Wrap in `{#if visible}`.\n\n## Expected Output\n\n- Toast slides in from top when shown\n- Modal fades in/out\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m "Add transition:fly and transition:fade"\n```\n';
export {
  transitionsFlyFade as default
};
