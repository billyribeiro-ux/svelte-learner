const stripeSetup = '---\ntitle: Stripe Setup\nmodule: 11\norder: 1\nconcepts:\n  - API keys, Products, Prices\n  - STRIPE_SECRET_KEY, WEBHOOK_SECRET\n  - $lib/server/stripe.ts\n---\n\n## Key Concepts\n\n- **Products** — What you sell\n- **Prices** — One-time or recurring; link to Products\n- **Webhooks** — Stripe notifies us when payment succeeds (reliable)\n\n## Hands-On\n\nCreate Stripe account. Add products and prices. Install stripe package. Add env vars. Create $lib/server/stripe.ts.\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m "Add Stripe and product setup"\n```\n';
export {
  stripeSetup as default
};
