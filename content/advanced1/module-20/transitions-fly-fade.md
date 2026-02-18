---
title: transition:fly and transition:fade
module: 20
order: 3
concepts:
  - transition:fly from svelte/transition
  - transition:fade
  - {#if} blocks trigger transitions
---

## Overview

Svelte's `transition:fly` and `transition:fade` animate elements when they enter or leave the DOM. Wrap content in `{#if visible}` and add the transition directive. Toast slides in from the top; modal overlay fades.

## Step 1: Create Toast Component

Create `trading-room/src/lib/components/Toast.svelte` with this **entire** contents:

```svelte
<script lang="ts">
  import { fly } from 'svelte/transition';
  import { cubicOut } from 'svelte/easing';

  let { message = '', visible = $bindable(false), duration = 3000 } = $props();

  $effect(() => {
    if (!visible) return;
    const t = setTimeout(() => { visible = false; }, duration);
    return () => clearTimeout(t);
  });
</script>

{#if visible}
  <div
    class="toast"
    out:fly={{ y: -50, duration: 200, easing: cubicOut }}
    in:fly={{ y: -50, duration: 200, easing: cubicOut }}
  >
    {message}
  </div>
{/if}

<style>
  .toast {
    position: fixed;
    top: 1rem;
    left: 50%;
    transform: translateX(-50%);
    padding: 0.75rem 1.5rem;
    background: #333;
    color: white;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.2);
    z-index: 9999;
  }
</style>
```

**Note:** Svelte 5 transition directives: `in:fly` and `out:fly`. Use `transition:fly` for both in/out with same params, or separate `in:` and `out:`.

## Step 2: Create Modal Component

Create `trading-room/src/lib/components/Modal.svelte` with this **entire** contents:

```svelte
<script lang="ts">
  import { fade } from 'svelte/transition';
  import { fly } from 'svelte/transition';

  let { open = $bindable(false), title = 'Modal' } = $props();
  let { children } = $props();
</script>

{#if open}
  <!-- Overlay: fade -->
  <div
    class="overlay"
    in:fade={{ duration: 150 }}
    out:fade={{ duration: 150 }}
    role="presentation"
  >
    <!-- Content: fly from center -->
    <div
      class="modal"
      in:fly={{ y: 20, duration: 200 }}
      out:fly={{ y: 20, duration: 150 }}
    >
      <h2>{title}</h2>
      <div class="body">
        {@render children?.()}
      </div>
    </div>
  </div>
{/if}

<style>
  .overlay {
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
  }
  .modal {
    background: white;
    padding: 1.5rem;
    border-radius: 8px;
    max-width: 400px;
    box-shadow: 0 8px 32px rgba(0,0,0,0.2);
  }
</style>
```

### What Each Part Does

- `transition:fade` / `in:fade` — Opacity 0 → 1 on enter, reverse on exit
- `transition:fly` / `in:fly` — Moves from offset (e.g. y: -50) to final position
- `{#if visible}` — Transitions run when block is added/removed

## Step 3: Use in a Page

```svelte
<script lang="ts">
  import Toast from '$lib/components/Toast.svelte';
  import Modal from '$lib/components/Modal.svelte';

  let toastVisible = false;
  let modalOpen = false;
</script>

<button onclick={() => toastVisible = true}>Show Toast</button>
<button onclick={() => modalOpen = true}>Open Modal</button>

<Toast bind:visible={toastVisible} message="Changes saved!" />
<Modal bind:open={modalOpen} title="Confirm">
  <p>Are you sure?</p>
</Modal>
```

## Expected Output

- Toast slides in from top when shown; auto-hides after 3s
- Modal overlay fades in; modal content flies in from slightly below

## Hands-On Checklist

1. [ ] Create Toast with transition:fly
2. [ ] Create Modal with overlay (fade) and content (fly)
3. [ ] Use both in a page

## Git Checkpoint

```bash
git add src/lib/components/Toast.svelte src/lib/components/Modal.svelte
git commit -m "Add transition:fly and transition:fade"
```

---

**Next up:** View Transitions API.
