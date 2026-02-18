const viewTransitionsApi = '---\ntitle: View Transitions API\nmodule: 16\norder: 1\nconcepts:\n  - onNavigate from $app/navigation\n  - document.startViewTransition()\n  - Crossfade, fallback for unsupported browsers\n---\n\n## Key Concepts\n\n- **View Transitions** — Browser captures old page, navigates, captures new, animates between\n- **onNavigate** — Hook to wrap navigation with transition\n- **Fallback** — If !startViewTransition, instant navigation (Safari, Firefox)\n\n## Hands-On\n\nAdd to root +layout.svelte: onNavigate with startViewTransition. Test crossfade between pages.\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m "Add view transitions"\n```\n';
export {
  viewTransitionsApi as default
};
