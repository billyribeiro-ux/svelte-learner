const lodTextureStreaming = '---\ntitle: LOD and Texture Streaming\nmodule: 25\norder: 4\nconcepts:\n  - Level of Detail\n  - Distance-based model swap\n  - Lazy texture load\n---\n\n## Key Concepts\n\n- **LOD** — Show low-poly when far, high-poly when close\n- **Lazy textures** — Load on demand\n\n## Step 1: Add LOD\n\nUse Threlte LOD or manual distance check. Swap models based on camera distance.\n\n## Expected Output\n\n- Better performance when zoomed out\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m "Add LOD and texture streaming"\n```\n';
export {
  lodTextureStreaming as default
};
