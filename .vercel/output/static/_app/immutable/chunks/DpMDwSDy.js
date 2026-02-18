const n=`---
title: Object Animation (Doors, Wheels)
module: 26
order: 2
concepts:
  - Access mesh by name
  - GSAP.rotateTo, GSAP.to for Object3D
---

## Key Concepts

- **getObjectByName** — Find door, wheel meshes in loaded model
- **GSAP.to(mesh.rotation, ...)** — Animate rotation

## Step 1: Animate Parts

Add buttons or hotspots; click animates door open, wheel spin, etc.

## Expected Output

- Interactive part animations

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add object animation"
\`\`\`
`;export{n as default};
