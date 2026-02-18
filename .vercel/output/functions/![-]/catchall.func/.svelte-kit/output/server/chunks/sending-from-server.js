const sendingFromServer = '---\ntitle: Sending from Server\nmodule: 15\norder: 3\nconcepts:\n  - sendEmail() from webhook handler\n  - Right moment: after purchase\n  - Await or fire-and-forget\n---\n\n## Key Concepts\n\n- **Server only** — API key never in client\n- **Webhook** — Trigger email after Stripe confirms payment\n- **Log failures** — Email can fail; log for retry\n\n## Hands-On\n\nIn Stripe webhook, after creating purchase, call sendEmail() with purchase confirmation. Pass user email, indicator name, license key.\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m "Send purchase confirmation email from webhook"\n```\n';
export {
  sendingFromServer as default
};
