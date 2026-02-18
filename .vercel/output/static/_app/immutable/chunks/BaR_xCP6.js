const e=`---
title: License Key Generation
module: 12
order: 1
concepts:
  - crypto.randomBytes for secure keys
  - license_keys table
  - Generate on purchase (webhook or success)
---

## Key Concepts

- **Secure random** — crypto.randomBytes(32).toString('hex')
- **Format** — XXXX-XXXX-XXXX-XXXX for readability (optional)
- **When** — In webhook after creating purchase
- **Uniqueness** — One key per user per indicator

## Hands-On

Create generateLicenseKey() in $lib/server/licenses.ts. In webhook, after purchase, generate and insert. Add unique constraint.

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add license key generation"
\`\`\`
`;export{e as default};
