const t=`---
title: Interactive Hotspots
module: 26
order: 5
concepts:
  - Raycasting for click
  - Phosphor icons for markers
---

## Key Concepts

- **Raycaster** — Cast ray from mouse; intersect with meshes
- **Hotspots** — Markers on model; click focuses or opens info

## Step 1: Hotspot System

Add hotspot meshes or overlay icons. On click, raycast to find target; animate or show details.

## Expected Output

- Clickable hotspots on product

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add interactive hotspots"
\`\`\`
`;export{t as default};
