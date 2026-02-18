const n=`---
title: Shareable Config Links
module: 27
order: 4
concepts:
  - Share button copies URL
  - Load config from query params
---

## Key Concepts

- **navigator.clipboard.writeText** — Copy full URL
- **Same URL** — Recipient loads and sees same config

## Step 1: Share Button

Button copies current URL (with params) to clipboard. Recipient pastes and sees same config.

## Expected Output

- Share works; links are shareable

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add shareable config links"
\`\`\`
`;export{n as default};
