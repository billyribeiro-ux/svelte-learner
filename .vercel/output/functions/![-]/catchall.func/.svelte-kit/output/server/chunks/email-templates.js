const emailTemplates = '---\ntitle: Email Templates\nmodule: 15\norder: 2\nconcepts:\n  - HTML email, inline CSS\n  - Placeholders: {{name}}, {{purchaseId}}\n  - renderPurchaseConfirmation(data)\n---\n\n## Key Concepts\n\n- **Email HTML** — Inline CSS, tables for layout\n- **Templates** — Placeholders for dynamic content\n- **XSS** — Escape user content in emails\n\n## Hands-On\n\nCreate purchase-confirmation template. Placeholders: userName, indicatorName, licenseKey. Function renderPurchaseConfirmation(data) returns HTML.\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m "Add email templates"\n```\n';
export {
  emailTemplates as default
};
