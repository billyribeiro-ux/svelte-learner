const roleBasedAccess = "---\ntitle: Role-Based Access\nmodule: 10\norder: 3\nconcepts:\n  - profiles.role or user_metadata.role\n  - Admin layout (admin)/\n  - First admin seeding\n---\n\n## Key Concepts\n\n- **Role** — 'user' | 'admin' stored in profiles\n- **Admin guard** — Check role === 'admin' in (admin)/+layout.server.ts\n- **Bootstrap** — Manual DB update or ADMIN_EMAIL env var for first admin\n\n## Hands-On\n\nAdd role to profiles. Create (admin)/admin with role check. Redirect non-admins. Document first admin setup.\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m \"Add role-based admin access\"\n```\n";
export {
  roleBasedAccess as default
};
