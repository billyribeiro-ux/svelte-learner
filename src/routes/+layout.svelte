<script lang="ts">
  import '../app.css';
  import { themeStore } from '$lib/stores/theme';
  import Sidebar from '$lib/components/Sidebar.svelte';
  import { onMount } from 'svelte';

  let { children } = $props();
  let sidebarOpen = $state(false);

  onMount(() => {
    themeStore.init();
  });

  function cycleTheme(): void {
    const current = $themeStore;
    if (current === 'system') themeStore.set('light');
    else if (current === 'light') themeStore.set('dark');
    else themeStore.set('system');
  }
</script>

<a href="#main" class="skip-link">Skip to main content</a>

<div class="app">
  <Sidebar open={sidebarOpen} onClose={() => (sidebarOpen = false)} />
  <main id="main" class="main">
    <header class="top-bar">
      <button
        type="button"
        class="menu-btn mobile-only"
        onclick={() => (sidebarOpen = true)}
        aria-label="Open navigation"
      >
        <span class="menu-icon" aria-hidden="true">☰</span>
      </button>
      <button
        type="button"
        class="theme-btn"
        onclick={cycleTheme}
        aria-label="Toggle theme"
        title="Cycle theme (light / dark / system)"
      >
        <span aria-hidden="true">{$themeStore === 'dark' ? '🌙' : $themeStore === 'light' ? '☀️' : '💻'}</span>
      </button>
    </header>
    {@render children()}
  </main>
</div>

<style>
  .app {
    display: flex;
    min-height: 100vh;
  }

  .main {
    flex: 1;
    margin-left: 280px;
    min-width: 0;
  }

  @media (max-width: 768px) {
    .main {
      margin-left: 0;
    }
  }

  .top-bar {
    display: flex;
    padding: var(--space-4);
    border-bottom: 1px solid var(--border);
    align-items: center;
    justify-content: flex-end;
    gap: var(--space-2);
  }

  @media (max-width: 768px) {
    .top-bar {
      justify-content: space-between;
    }
  }

  .menu-btn.mobile-only {
    display: none;
  }

  @media (max-width: 768px) {
    .menu-btn.mobile-only {
      display: block;
    }
  }

  .menu-btn {
    background: none;
    border: none;
    padding: var(--space-2);
    cursor: pointer;
    font-size: 1.25rem;
    color: var(--text-primary);
    border-radius: 6px;
  }

  .menu-btn:hover {
    background: var(--bg-secondary);
  }

  .menu-btn:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }

  .theme-btn {
    background: none;
    border: none;
    padding: var(--space-2);
    cursor: pointer;
    font-size: 1.25rem;
    border-radius: 6px;
  }

  .theme-btn:hover {
    background: var(--bg-secondary);
  }
</style>
