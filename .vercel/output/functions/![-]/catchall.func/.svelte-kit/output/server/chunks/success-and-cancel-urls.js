const successAndCancelUrls = '---\ntitle: Success and Cancel URLs\nmodule: 11\norder: 3\nconcepts:\n  - /checkout/success with ?session_id\n  - stripe.checkout.sessions.retrieve()\n  - Create purchase record (or rely on webhook)\n  - Idempotency\n---\n\n## Key Concepts\n\n- **Success page** — Fetch session, verify paid, optionally create purchase\n- **Webhook** — More reliable; user might close browser before success page\n- **Idempotency** — Upsert so refresh doesn\'t duplicate\n\n## Hands-On\n\nCreate /checkout/success. Read session_id. Retrieve session. If paid, create purchase (upsert). Handle cancel URL.\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m "Handle Stripe checkout success and cancel"\n```\n';
export {
  successAndCancelUrls as default
};
