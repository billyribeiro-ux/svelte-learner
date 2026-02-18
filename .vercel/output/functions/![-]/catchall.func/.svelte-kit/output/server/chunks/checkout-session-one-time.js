const checkoutSessionOneTime = '---\ntitle: Checkout Session (One-Time)\nmodule: 11\norder: 2\nconcepts:\n  - stripe.checkout.sessions.create()\n  - mode: \'payment\', line_items\n  - metadata for webhook\n  - Redirect to session.url\n---\n\n## Key Concepts\n\n- **Checkout** — Stripe\'s hosted payment page; we never touch card data\n- **metadata** — Pass userId, indicatorId for webhook to create purchase\n- **success_url, cancel_url** — Where to send user after payment\n\n## Hands-On\n\nAdd "Buy Now" on indicator detail. Form action creates Checkout Session. Redirect to session.url.\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m "Add Stripe Checkout for one-time purchase"\n```\n';
export {
  checkoutSessionOneTime as default
};
