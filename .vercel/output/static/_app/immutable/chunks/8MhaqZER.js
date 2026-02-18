const n=`---
title: Purchase Confirmation Email
module: 15
order: 4
concepts:
  - Content: thanks, license key, dashboard link
  - Subject line
  - End-to-end test
---

## Key Concepts

- **Receipt** — Users expect it
- **Include key** — So they have it even if browser closed
- **Subject** — "Your [Indicator Name] license key"
- **Test** — Stripe test mode, test cards

## Hands-On

Finalize purchase confirmation email. Test end-to-end. Document testing steps.

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Complete purchase confirmation email"
\`\`\`
`;export{n as default};
