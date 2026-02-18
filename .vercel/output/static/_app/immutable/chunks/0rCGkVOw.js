const n=`---
title: Gated Download Routes
module: 12
order: 2
concepts:
  - GET /api/download/[indicatorId]
  - Verify auth and purchase
  - Stream file, 403 if unauthorized
---

## Key Concepts

- **Gate** — Check before serving; never expose paid files publicly
- **Verify** — User logged in AND has purchase for this indicator
- **Stream** — Content-Disposition: attachment for download

## Hands-On

Place indicator files in server-only location or Supabase Storage. Create download route. Verify purchase. Stream file. Add download button in dashboard.

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add gated download route"
\`\`\`
`;export{n as default};
