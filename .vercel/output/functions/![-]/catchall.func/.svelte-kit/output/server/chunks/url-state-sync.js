const urlStateSync = '---\ntitle: URL State Sync\nmodule: 27\norder: 3\nconcepts:\n  - $effect to sync config to URL\n  - ?trim=x&color=y\n  - Load from URL on mount\n---\n\n## Key Concepts\n\n- **replaceState** — Update URL with config params\n- **$page.url.searchParams** — Read on load to restore config\n\n## Step 1: URL Sync\n\n$effect: when config changes, update ?trim=&color=. On mount, read params and set config.\n\n## Expected Output\n\n- URL reflects config; refresh preserves it\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m "Add URL state sync"\n```\n';
export {
  urlStateSync as default
};
