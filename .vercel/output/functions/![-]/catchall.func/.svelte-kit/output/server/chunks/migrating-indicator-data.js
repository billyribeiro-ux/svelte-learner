const migratingIndicatorData = '---\ntitle: Migrating Indicator Data\nmodule: 8\norder: 5\nconcepts:\n  - Data seeding\n  - One-time migration from static files\n  - Single source of truth\n---\n\n## Key Concepts\n\n- **Seed script** — Insert existing indicator content into DB\n- **Remove indicators.ts** — Database is now source of truth\n- **Verify** — All indicator pages still work after migration\n\n## Hands-On\n\nWrite a seed script or use Supabase SQL editor to insert indicators from `indicators.ts`. Remove or deprecate the static file. Verify routes.\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m "Migrate indicator data to database"\n```\n';
export {
  migratingIndicatorData as default
};
