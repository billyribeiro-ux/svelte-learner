<script lang="ts">
  import { page } from '$app/stores';
  import { CURRICULUM, type Phase, type Module } from '$lib/data/curriculum';
  import { progressStore, isLessonComplete } from '$lib/stores/progress';

  interface Props {
    open?: boolean;
    onClose?: () => void;
  }

  let { open = false, onClose }: Props = $props();

  function href(phaseId: string, moduleId: number, lessonSlug: string): string {
    return `/${phaseId}/module/${moduleId}/lesson/${lessonSlug}`;
  }

  function isActive(phaseId: string, moduleId: number, lessonSlug: string): boolean {
    const p = $page;
    return p.url.pathname === href(phaseId, moduleId, lessonSlug);
  }
</script>

<aside class="sidebar" class:open data-open={open} aria-label="Course navigation">
  <div class="sidebar-inner">
    <div class="brand">
      <a href="/">Svelte Course</a>
    </div>
    <nav class="nav">
      {#each CURRICULUM as phase (phase.id)}
        <div class="phase">
          <h2 class="phase-title">{phase.title}</h2>
          {#each phase.modules as module (module.id)}
            <div class="module">
              <h3 class="module-title">{module.title}</h3>
              <ul class="lessons">
                {#each module.lessons as lesson, i (lesson.slug)}
                  {@const lessonHref = href(phase.id, module.id, lesson.slug)}
                  {@const complete = isLessonComplete($progressStore, phase.id, module.id, lesson.slug)}
                  {@const active = isActive(phase.id, module.id, lesson.slug)}
                  <li class="lesson" class:active>
                    <a
                      href={lessonHref}
                      class="lesson-link"
                      class:complete
                      aria-current={active ? 'page' : undefined}
                    >
                      <span class="lesson-num">{i + 1}</span>
                      {#if complete}
                        <span class="check" aria-hidden="true">✓</span>
                      {/if}
                      <span class="lesson-title">{lesson.title}</span>
                    </a>
                  </li>
                {/each}
              </ul>
            </div>
          {/each}
        </div>
      {/each}
    </nav>
  </div>
  {#if onClose && open}
    <button
      type="button"
      class="overlay"
      onclick={onClose}
      aria-label="Close navigation"
    ></button>
  {/if}
</aside>

<style>
  .sidebar {
    --sidebar-width: 280px;
    width: var(--sidebar-width);
    min-width: var(--sidebar-width);
    height: 100vh;
    position: fixed;
    left: 0;
    top: 0;
    background: var(--bg-secondary);
    border-right: 1px solid var(--border);
    overflow-y: auto;
    z-index: 40;
    transition: transform 0.2s ease;
  }

  @media (max-width: 768px) {
    .sidebar {
      transform: translateX(-100%);
    }

    .sidebar.open {
      transform: translateX(0);
      box-shadow: 4px 0 24px rgba(0, 0, 0, 0.15);
    }
  }

  .sidebar-inner {
    padding: var(--space-4);
    padding-bottom: var(--space-16);
  }

  .brand {
    margin-bottom: var(--space-6);
    padding-bottom: var(--space-4);
    border-bottom: 1px solid var(--border);
  }

  .brand a {
    font-weight: 700;
    font-size: 1.125rem;
    color: var(--text-primary);
    text-decoration: none;
  }

  .brand a:hover {
    color: var(--accent);
  }

  .phase-title {
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--text-tertiary);
    margin: var(--space-4) 0 var(--space-2);
  }

  .phase-title:first-of-type {
    margin-top: 0;
  }

  .module-title {
    font-size: 0.8125rem;
    font-weight: 600;
    color: var(--text-secondary);
    margin: var(--space-4) 0 var(--space-2);
    padding-left: 0;
  }

  .lessons {
    list-style: none;
    margin: 0;
    padding: 0;
  }

  .lesson {
    margin: 0;
  }

  .lesson-link {
    display: flex;
    align-items: center;
    gap: var(--space-2);
    padding: var(--space-2) var(--space-3);
    border-radius: 6px;
    text-decoration: none;
    color: var(--text-secondary);
    font-size: 0.875rem;
    transition: background 0.15s ease, color 0.15s ease;
  }

  .lesson-link:hover {
    background: var(--bg-tertiary);
    color: var(--text-primary);
  }

  .lesson-link.complete .lesson-title {
    font-weight: 500;
  }

  .lesson.active .lesson-link {
    background: color-mix(in srgb, var(--accent) 12%, transparent);
    color: var(--accent);
    font-weight: 600;
  }

  .lesson-num {
    flex-shrink: 0;
    width: 1.25rem;
    font-variant-numeric: tabular-nums;
    color: var(--text-tertiary);
  }

  .lesson.active .lesson-num {
    color: var(--accent);
  }

  .check {
    flex-shrink: 0;
    color: var(--success);
    font-size: 0.75rem;
  }

  .lesson-title {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .overlay {
    display: none;
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.4);
    border: none;
    cursor: pointer;
    z-index: -1;
  }

  @media (max-width: 768px) {
    .sidebar.open .overlay {
      display: block;
    }
  }
</style>
