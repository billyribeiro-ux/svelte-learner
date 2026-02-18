const materialColorSwaps = '---\ntitle: Material and Color Swaps\nmodule: 25\norder: 3\nconcepts:\n  - $props() for color\n  - MeshStandardMaterial color\n---\n\n## Key Concepts\n\n- **Color prop** — Parent passes selected color; child updates material\n- **MeshStandardMaterial** — color property is reactive\n\n## Step 1: Pass Color to ProductModel\n\nProductModel accepts `color` via $props(). Find mesh by name or traverse; set material.color.\n\n## Expected Output\n\n- Changing color in configurator updates 3D model\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m "Add material color swaps"\n```\n';
export {
  materialColorSwaps as default
};
