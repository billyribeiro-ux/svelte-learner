---
title: Threlte Scene Setup
module: 21
order: 1
concepts:
  - Canvas, Scene, PerspectiveCamera
  - OrbitControls
  - @threlte/core and @threlte/extras
---

## Overview

Threlte provides declarative Svelte components for Three.js. Use `Canvas` as the root (creates WebGL context and render loop), `Scene`, `PerspectiveCamera`, and `OrbitControls` for a 3D viewport you can orbit with the mouse.

## Step 1: Install Threlte

```bash
pnpm add @threlte/core @threlte/extras
```

## Step 2: Create Chart3D Component

Create `trading-room/src/lib/components/Chart3D.svelte` with this **entire** contents:

```svelte
<script lang="ts">
  import { Canvas } from '@threlte/core';
  import { OrbitControls } from '@threlte/extras';

  let { children } = $props();
</script>

<Canvas
  gl={{ antialias: true }}
  camera={{ fov: 60, near: 0.1, far: 1000, position: [0, 5, 10] }}
  flat
>
  <OrbitControls enableDamping dampingFactor={0.05} />
  <scene>
    <mesh position={[0, 0, 0]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#4488ff" />
    </mesh>
  </scene>
</Canvas>
```

### What Each Part Does

- `Canvas` — Root; creates WebGL context, resize handling, and render loop
- `camera` — PerspectiveCamera config; `position: [0, 5, 10]` places it above and in front
- `OrbitControls` — Mouse drag to rotate, scroll to zoom
- `mesh` + `boxGeometry` — Simple cube placeholder (replace with candlesticks later)

## Step 3: Use in a Page

```svelte
<script lang="ts">
  import Chart3D from '$lib/components/Chart3D.svelte';
</script>

<div class="chart-container">
  <Chart3D />
</div>

<style>
  .chart-container {
    width: 100%;
    height: 400px;
  }
</style>
```

Threlte's `Canvas` fills its parent; ensure the parent has explicit dimensions (e.g. `height: 400px`).

## Expected Output

- 3D viewport with a blue cube
- Drag to orbit, scroll to zoom

## Hands-On Checklist

1. [ ] Install @threlte/core and @threlte/extras
2. [ ] Create Chart3D with Canvas, camera, OrbitControls, and a test mesh
3. [ ] Add to page with fixed height container

## Git Checkpoint

```bash
git add src/lib/components/Chart3D.svelte
git commit -m "Add Threlte 3D scene setup"
```

---

**Next up:** 3D Candlestick Geometry.
