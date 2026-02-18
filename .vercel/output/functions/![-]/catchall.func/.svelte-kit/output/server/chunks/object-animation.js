const objectAnimation = '---\ntitle: Object Animation (Doors, Wheels)\nmodule: 26\norder: 2\nconcepts:\n  - Access mesh by name\n  - GSAP.rotateTo, GSAP.to for Object3D\n---\n\n## Key Concepts\n\n- **getObjectByName** — Find door, wheel meshes in loaded model\n- **GSAP.to(mesh.rotation, ...)** — Animate rotation\n\n## Step 1: Animate Parts\n\nAdd buttons or hotspots; click animates door open, wheel spin, etc.\n\n## Expected Output\n\n- Interactive part animations\n\n## Git Checkpoint\n\n```bash\ngit add .\ngit commit -m "Add object animation"\n```\n';
export {
  objectAnimation as default
};
