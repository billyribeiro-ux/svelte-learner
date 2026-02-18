const gltfLoading = '---\ntitle: GLTF Loading\nmodule: 25\norder: 2\nconcepts:\n  - useLoader from @threlte/gltf\n  - GLB/GLTF format\n---\n\n## Key Concepts\n\n- **@threlte/gltf** — Load GLB files; returns scene\n- **ProductModel** — Wraps loader; displays model in scene\n\n## Step 1: ProductModel Component\n\nUse useLoader to load static/models/product.glb. Add to Scene3D.\n\n## Expected Output\n\n- 3D model renders in scene\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m "Add GLTF loading"\n```\n';
export {
  gltfLoading as default
};
