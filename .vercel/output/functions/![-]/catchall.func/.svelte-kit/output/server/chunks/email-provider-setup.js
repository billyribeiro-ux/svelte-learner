const emailProviderSetup = '---\ntitle: Email Provider Setup\nmodule: 15\norder: 1\nconcepts:\n  - Resend or Postmark\n  - API key, domain verification\n  - $lib/server/email.ts\n---\n\n## Key Concepts\n\n- **Transactional email** — Receipts, notifications (not marketing)\n- **Resend/Postmark** — Simple API, good deliverability\n- **Domain verification** — DNS records for legitimacy\n\n## Hands-On\n\nSign up for Resend. Verify domain. Add API key. Create $lib/server/email.ts with sendEmail(). Test send.\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m "Add email provider and send utility"\n```\n';
export {
  emailProviderSetup as default
};
