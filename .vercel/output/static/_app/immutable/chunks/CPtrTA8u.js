const n=`---
title: Email Templates
module: 15
order: 2
concepts:
  - HTML email, inline CSS
  - Placeholders: {{name}}, {{purchaseId}}
  - renderPurchaseConfirmation(data)
---

## Key Concepts

- **Email HTML** — Inline CSS, tables for layout
- **Templates** — Placeholders for dynamic content
- **XSS** — Escape user content in emails

## Hands-On

Create purchase-confirmation template. Placeholders: userName, indicatorName, licenseKey. Function renderPurchaseConfirmation(data) returns HTML.

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add email templates"
\`\`\`
`;export{n as default};
