const modelLodFrustum = '---\ntitle: Model LOD and Frustum Culling\nmodule: 28\norder: 1\nconcepts:\n  - LOD levels\n  - Frustum culling (Three.js default)\n---\n\n## Key Concepts\n\n- **LOD** — Multiple detail levels; swap by distance\n- **Frustum culling** — Don\'t render off-screen (automatic)\n\n## Step 1: LOD in ProductModel\n\nAdd LOD levels or distance-based model swap.\n\n## Expected Output\n\n- Better performance\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m "Add model LOD"\n```\n';
export {
  modelLodFrustum as default
};
