const formPersistence = '---\ntitle: Form Persistence\nmodule: 27\norder: 5\nconcepts:\n  - localStorage for draft\n  - Optional POST /api/configs\n---\n\n## Key Concepts\n\n- **localStorage** — Save config as draft; restore on return\n- **Backend** — Optional: save to DB for logged-in users\n\n## Step 1: Persist Draft\n\nOn config change, save to localStorage. On load, restore if no URL params.\n\n## Expected Output\n\n- Leaving and returning restores draft\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m "Add form persistence"\n```\n';
export {
  formPersistence as default
};
