const queryFormCommand = '---\ntitle: Query, Form, Command\nmodule: 17\norder: 3\nconcepts:\n  - Query: reads, deduplicated\n  - Form: form submission\n  - Command: mutations outside forms\n---\n\n## Key Concepts\n\n- **Query** — Optimized for fetches; dedup, batch\n- **Form** — Progressive enhancement with forms\n- **Command** — Ad-hoc actions (delete, toggle)\n- **When** — Query for reads, Form for forms, Command for rest\n\n## Hands-On\n\nCreate getUserPurchases as query. Create copyLicenseKey or similar as command. Use in dashboard.\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m "Add query and command remote functions"\n```\n';
export {
  queryFormCommand as default
};
