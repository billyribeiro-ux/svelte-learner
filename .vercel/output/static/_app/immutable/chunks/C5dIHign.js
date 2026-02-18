const n=`---
title: URL State Sync
module: 27
order: 3
concepts:
  - $effect to sync config to URL
  - ?trim=x&color=y
  - Load from URL on mount
---

## Key Concepts

- **replaceState** — Update URL with config params
- **$page.url.searchParams** — Read on load to restore config

## Step 1: URL Sync

$effect: when config changes, update ?trim=&color=. On mount, read params and set config.

## Expected Output

- URL reflects config; refresh preserves it

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add URL state sync"
\`\`\`
`;export{n as default};
