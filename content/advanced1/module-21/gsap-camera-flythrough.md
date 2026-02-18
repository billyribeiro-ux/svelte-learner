---
title: GSAP Camera Fly-Through
module: 21
order: 5
concepts:
  - GSAP.to for camera position
  - $effect on symbol change
  - Animate camera to new viewpoint
---

## Overview

When the user switches symbol, animate the camera to a new angle (e.g., slight orbit) using GSAP. Use `$effect` that watches `symbol`, runs `gsap.to(camera.position, {...})`, and returns a teardown to kill the animation if the component unmounts mid-flight.

## Step 1: Get Camera Ref in Chart3D

Threlte provides the camera via context. Use `useThrelte` or `getThrelte` to access it, or pass the camera as a prop. In Threlte, the default camera is available. Check Threlte docs for camera access—commonly via `useThrelte().camera` or similar.

For simplicity, we'll use a `PerspectiveCamera` with a ref and animate that:

```svelte
<script lang="ts">
  import { Canvas } from '@threlte/core';
  import { OrbitControls } from '@threlte/extras';
  import gsap from 'gsap';
  import Candlestick3D from './Candlestick3D.svelte';
  import VolumeSurface from './VolumeSurface.svelte';

  let { symbol = 'AAPL', ohlcv = [] } = $props();
  let camera: THREE.PerspectiveCamera;
</script>

<Canvas>
  <T.PerspectiveCamera
    makeDefault
    bind:ref={camera}
    position={[0, 5, 10]}
    fov={60}
  />
  <OrbitControls />
  ...
</Canvas>
```

**Note:** Threlte v8 may use different camera setup. The Canvas creates a default camera. To animate it, we need a reference. Threlte's `useThrelte()` returns `{ camera }`. In a child of Canvas:

```svelte
<script lang="ts">
  import { useThrelte } from '@threlte/core';
  import gsap from 'gsap';

  let { symbol = 'AAPL' } = $props();
  const { camera } = useThrelte();

  $effect(() => {
    if (!camera) return;
    const pos = { x: 0, y: 5, z: 10 };
    const tl = gsap.timeline();
    tl.to(camera.position, { x: pos.x + 2, y: pos.y + 1, z: pos.z, duration: 0.8, ease: 'power2.inOut' });
    return () => tl.kill();
  });
</script>
```

## Step 2: CameraFlyThrough Component

Create `trading-room/src/lib/components/CameraFlyThrough.svelte` (use inside Canvas):

```svelte
<script lang="ts">
  import { useThrelte } from '@threlte/core';
  import gsap from 'gsap';

  let { symbol = 'AAPL' } = $props();
  const { camera } = useThrelte();

  $effect(() => {
    if (!camera) return;

    const angles: Record<string, [number, number, number]> = {
      AAPL: [2, 6, 10],
      MSFT: [-2, 5, 12],
      GOOGL: [0, 7, 8],
    };
    const [x, y, z] = angles[symbol] ?? [0, 5, 10];

    const tl = gsap.timeline();
    tl.to(camera.position, { x, y, z, duration: 0.8, ease: 'power2.inOut' });

    return () => tl.kill();
  });
</script>
```

### What Each Part Does

- `useThrelte().camera` — Access the active Three.js camera
- `gsap.to(camera.position, {...})` — Animate position to new viewpoint
- `return () => tl.kill()` — Teardown: stop animation if component unmounts or symbol changes again

## Step 3: Add to Chart3D

```svelte
<Canvas>
  <OrbitControls />
  <CameraFlyThrough symbol={symbol} />
  <Candlestick3D ohlcv={ohlcv} />
  <VolumeSurface volumes={ohlcv.map(c => c.volume)} />
</Canvas>
```

## Expected Output

- Switching symbol triggers camera fly-through to a new angle

## Hands-On Checklist

1. [ ] Create CameraFlyThrough with useThrelte
2. [ ] $effect on symbol; gsap.to(camera.position)
3. [ ] Return teardown to kill timeline

## Git Checkpoint

```bash
git add src/lib/components/CameraFlyThrough.svelte
git commit -m "Add GSAP camera fly-through"
```
