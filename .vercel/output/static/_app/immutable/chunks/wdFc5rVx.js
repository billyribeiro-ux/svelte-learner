const n=`---
title: Email Provider Setup
module: 15
order: 1
concepts:
  - Resend or Postmark
  - API key, domain verification
  - $lib/server/email.ts
---

## Key Concepts

- **Transactional email** — Receipts, notifications (not marketing)
- **Resend/Postmark** — Simple API, good deliverability
- **Domain verification** — DNS records for legitimacy

## Hands-On

Sign up for Resend. Verify domain. Add API key. Create $lib/server/email.ts with sendEmail(). Test send.

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add email provider and send utility"
\`\`\`
`;export{n as default};
