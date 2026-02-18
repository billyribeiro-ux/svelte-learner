const interactiveHotspots = '---\ntitle: Interactive Hotspots\nmodule: 26\norder: 5\nconcepts:\n  - Raycasting for click\n  - Phosphor icons for markers\n---\n\n## Key Concepts\n\n- **Raycaster** — Cast ray from mouse; intersect with meshes\n- **Hotspots** — Markers on model; click focuses or opens info\n\n## Step 1: Hotspot System\n\nAdd hotspot meshes or overlay icons. On click, raycast to find target; animate or show details.\n\n## Expected Output\n\n- Clickable hotspots on product\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m "Add interactive hotspots"\n```\n';
export {
  interactiveHotspots as default
};
