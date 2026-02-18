const salesOverview = '---\ntitle: Sales Overview\nmodule: 14\norder: 2\nconcepts:\n  - Aggregate: count, revenue\n  - Recent purchases table\n  - Optional charts\n---\n\n## Key Concepts\n\n- **Aggregates** — Total purchases, total revenue\n- **Source** — DB or Stripe API\n- **Recent** — Table of latest purchases with user, indicator, date, amount\n\n## Hands-On\n\nCreate (admin)/admin/sales. Load recent purchases. Display table. Add aggregate stats.\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m "Add admin sales overview"\n```\n';
export {
  salesOverview as default
};
