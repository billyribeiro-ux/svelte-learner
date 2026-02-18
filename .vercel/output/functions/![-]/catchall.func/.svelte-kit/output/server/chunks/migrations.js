const migrations = '---\ntitle: Migrations\nmodule: 8\norder: 3\nconcepts:\n  - Version-controlled schema changes\n  - supabase/migrations/\n  - Idempotent scripts\n---\n\n## Key Concepts\n\n- **Migrations** — Forward-only schema evolution\n- **Idempotent** — `CREATE TABLE IF NOT EXISTS` can run multiple times safely\n- **Order matters** — Create tables before adding foreign keys\n\n## Hands-On\n\nCreate migration files for all tables: indicators, profiles, purchases, subscriptions, license_keys. Include trigger to auto-create profile on signup.\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m "Add database migrations"\n```\n';
export {
  migrations as default
};
