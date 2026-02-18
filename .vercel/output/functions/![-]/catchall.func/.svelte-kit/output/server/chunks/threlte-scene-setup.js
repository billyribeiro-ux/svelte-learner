const threlteSceneSetup = '---\ntitle: Threlte Scene Setup\nmodule: 21\norder: 1\nconcepts:\n  - Canvas, Scene, PerspectiveCamera\n  - OrbitControls\n  - @threlte/core and @threlte/extras\n---\n\n## Key Concepts\n\n- **Threlte** — Svelte components for Three.js; declarative 3D\n- **Canvas** — Root; creates WebGL context and render loop\n\n## Step 1: Install and Create Chart3D\n\n```bash\npnpm add @threlte/core @threlte/extras\n```\n\nCreate `Chart3D.svelte` with Canvas, Scene, PerspectiveCamera, OrbitControls.\n\n## Expected Output\n\n- 3D viewport with orbit controls (drag to rotate)\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m "Add Threlte 3D scene setup"\n```\n';
export {
  threlteSceneSetup as default
};
