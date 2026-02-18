const subscriptionStatus = '---\ntitle: Subscription Status\nmodule: 13\norder: 3\nconcepts:\n  - Load current subscription\n  - Plan, status, period end\n  - Customer Portal link\n---\n\n## Key Concepts\n\n- **Display** — Plan name, active/canceled/past_due, next charge date\n- **Manage** — Button opens Stripe Customer Portal\n- **No subscription** — "Upgrade" CTA\n\n## Hands-On\n\nCreate (dashboard)/dashboard/subscription. Load subscription. Show status. Add Customer Portal link.\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m "Add subscription status page"\n```\n';
export {
  subscriptionStatus as default
};
