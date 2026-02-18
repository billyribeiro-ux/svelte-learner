const volumeSurface = '---\ntitle: Volume Surface\nmodule: 21\norder: 3\nconcepts:\n  - PlaneGeometry with vertex displacement\n  - Volume as height\n  - Shader or position attribute\n---\n\n## Key Concepts\n\n- **PlaneGeometry** — Grid of vertices; we displace Y by volume\n- **Position attribute** — Modify `position.array` to raise vertices\n\n## Step 1: VolumeSurface Component\n\nCreate plane; for each vertex, set Y based on volume at that index. Add below candlesticks in Chart3D.\n\n## Expected Output\n\n- Volume renders as 3D surface under chart\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m "Add volume surface"\n```\n';
export {
  volumeSurface as default
};
