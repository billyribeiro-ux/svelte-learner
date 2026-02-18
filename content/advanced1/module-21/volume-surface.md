---
title: Volume Surface
module: 21
order: 3
concepts:
  - PlaneGeometry with vertex displacement
  - Volume as height
  - Shader or position attribute
---

## Overview

Render volume as a 3D surface: a grid of vertices where each column's height represents volume at that bar index. Use `PlaneGeometry` (or `BufferGeometry`) and modify the position attribute's Y values.

## Step 1: Create VolumeSurface Component

Create `trading-room/src/lib/components/VolumeSurface.svelte` (use inside Threlte Canvas):

```svelte
<script lang="ts">
  import { T } from '@threlte/core';
  import * as THREE from 'three';

  let { volumes = [] }: { volumes: number[] } = $props();

  const geo = $state(new THREE.PlaneGeometry(10, 2, 20, 1));

  $effect(() => {
    if (volumes.length === 0) return;
    const pos = geo.attributes.position;
    const maxVol = Math.max(...volumes, 1);
    for (let i = 0; i < pos.count; i++) {
      const xi = Math.min(Math.floor((i / pos.count) * volumes.length), volumes.length - 1);
      const vol = volumes[xi] ?? 0;
      pos.setY(i, (vol / maxVol) * 0.5);
    }
    pos.needsUpdate = true;
  });
</script>

{#if volumes.length > 0}
  <T.Mesh position={[0, -3, 0]} rotation={[-Math.PI / 2, 0, 0]} geometry={geo}>
    <T.MeshStandardMaterial color="#334455" wireframe />
  </T.Mesh>
{/if}
```

### What Each Part Does

- `PlaneGeometry(10, 2, segX, 1)` — Width 10, height 2, segments for vertex count
- `position.setY(i, y)` — Displace vertex Y by normalized volume
- `rotation={[-Math.PI/2, 0, 0]}` — Lay plane flat (XZ) so columns go up

## Step 2: Add to Chart3D

```svelte
<Candlestick3D ohlcv={ohlcv} />
<VolumeSurface volumes={ohlcv.map(c => c.volume)} />
```

## Expected Output

- Volume renders as 3D surface (wireframe) below the candlesticks

## Hands-On Checklist

1. [ ] Create VolumeSurface with PlaneGeometry
2. [ ] Displace Y by volume; update when volumes change
3. [ ] Add below candlesticks in Chart3D

## Git Checkpoint

```bash
git add src/lib/components/VolumeSurface.svelte
git commit -m "Add volume surface"
```

---

**Next up:** $state-driven updates.
