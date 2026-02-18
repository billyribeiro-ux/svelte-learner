const hdriEnvironment = '---\ntitle: HDRI Environment\nmodule: 25\norder: 5\nconcepts:\n  - Environment map\n  - Reflections\n  - HDR loader\n---\n\n## Key Concepts\n\n- **HDRI** — High dynamic range image for realistic lighting and reflections\n- **Environment** — Threlte or Three.js env map support\n\n## Step 1: Add Environment\n\nLoad HDR and set as scene environment. Improves reflections on metal/glass.\n\n## Expected Output\n\n- Model has realistic reflections\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m "Add HDRI environment"\n```\n';
export {
  hdriEnvironment as default
};
