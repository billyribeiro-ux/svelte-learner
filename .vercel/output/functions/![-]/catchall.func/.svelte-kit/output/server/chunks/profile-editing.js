const profileEditing = "---\ntitle: Profile Editing\nmodule: 13\norder: 4\nconcepts:\n  - Form: full_name, optional email\n  - Form action updates profiles table\n  - Password change (optional)\n---\n\n## Key Concepts\n\n- **Update** — supabase.from('profiles').update().eq('id', user.id)\n- **Email change** — May require re-verification\n- **Password** — Separate form, updateUser({ password })\n\n## Hands-On\n\nCreate (dashboard)/dashboard/profile. Form for name. Form action updates profile. Optionally add password change.\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m \"Add profile editing\"\n```\n";
export {
  profileEditing as default
};
