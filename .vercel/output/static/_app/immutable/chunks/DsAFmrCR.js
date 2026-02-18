const n=`---
title: Setting Up Remote Functions
module: 17
order: 2
concepts:
  - experimental: { remoteFunctions: true }
  - .remote.ts files
  - Export async function, client import
---

## Key Concepts

- **Config** — svelte.config.js kit.experimental
- **File** — $lib/*.remote.ts, export async functions
- **Client** — Import and call; runs on server, returns to client

## Hands-On

Enable remote functions. Create $lib/indicators.remote.ts with getIndicators(). Call from page. Verify data loads.

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add remote functions setup"
\`\`\`
`;export{n as default};
