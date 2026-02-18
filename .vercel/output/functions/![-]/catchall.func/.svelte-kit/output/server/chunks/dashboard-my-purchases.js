const dashboardMyPurchases = "---\ntitle: Dashboard — My Purchases\nmodule: 12\norder: 3\nconcepts:\n  - Load purchases for current user\n  - Join with indicators for name\n  - Download button, receipt link\n---\n\n## Key Concepts\n\n- **Purchases list** — User's order history\n- **Join** — purchases + indicators for display\n- **Actions** — Download (gated route), Receipt (Stripe)\n\n## Hands-On\n\nCreate (dashboard)/dashboard/purchases. Load user's purchases. Display list with download buttons.\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m \"Add purchases list to dashboard\"\n```\n";
export {
  dashboardMyPurchases as default
};
