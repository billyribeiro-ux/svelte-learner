const subscriptions = '---\ntitle: Subscriptions\nmodule: 11\norder: 4\nconcepts:\n  - mode: \'subscription\'\n  - Stripe Customer Portal\n  - stripe_customer_id, stripe_subscription_id\n---\n\n## Key Concepts\n\n- **Recurring** — Checkout with subscription price\n- **Customer Portal** — Stripe\'s hosted "Manage subscription" page\n- **Store IDs** — customer_id and subscription_id for portal link\n\n## Hands-On\n\nAdd subscription product/price. Create Checkout for subscription. Store customer and subscription IDs. Add "Manage subscription" button to dashboard.\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m "Add subscription checkout and customer portal"\n```\n';
export {
  subscriptions as default
};
