const subscriberManagement = '---\ntitle: Subscriber Management\nmodule: 14\norder: 3\nconcepts:\n  - List active subscriptions\n  - Join with profiles for email\n  - Filter: active, canceled, past_due\n---\n\n## Key Concepts\n\n- **Read-only** — View who\'s subscribed; cancel via Stripe\n- **Columns** — Email, plan, status, period end\n- **Filter** — Tabs or dropdown for status\n\n## Hands-On\n\nCreate (admin)/admin/subscribers. Load subscriptions with user email. Display table with filters.\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m "Add admin subscriber list"\n```\n';
export {
  subscriberManagement as default
};
