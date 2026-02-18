<script lang="ts">
  import { page } from '$app/stores';
  import { progressStore } from '$lib/stores/progress';
  import MarkdownRenderer from '$lib/components/MarkdownRenderer.svelte';
  import { lessonPath } from '$lib/data/curriculum';

  let { data }: { data: import('./$types').PageData } = $props();
</script>

<div class="lesson-page">
  <nav class="breadcrumbs" aria-label="Breadcrumb">
    <a href="/">Home</a>
    <span class="sep">/</span>
    <a href="/beginner">{data.phase.title}</a>
    <span class="sep">/</span>
    <span>{data.module.title}</span>
    <span class="sep">/</span>
    <span aria-current="page">{data.lesson.title}</span>
  </nav>

  <article class="lesson-article">
    <header class="lesson-header">
      <h1>{data.lesson.title}</h1>
      <div class="actions">
        <button
          type="button"
          class="complete-btn"
          onclick={() =>
            progressStore.toggle(data.phase.id, data.module.id, data.lesson.slug)}
          aria-pressed={$progressStore[data.phase.id]?.[String(data.module.id)]?.[data.lesson.slug]}
          aria-label="Mark lesson as complete"
        >
          {$progressStore[data.phase.id]?.[String(data.module.id)]?.[data.lesson.slug]
            ? '✓ Complete'
            : 'Mark complete'}
        </button>
      </div>
    </header>

    {#if data.content}
      <div class="lesson-body">
        <MarkdownRenderer content={data.content} />
      </div>
    {:else}
      <p class="coming-soon">This lesson is coming soon. Check back later.</p>
    {/if}

    <nav class="lesson-nav" aria-label="Lesson navigation">
      {#if data.prev}
        <a href={data.prev.href} class="nav-prev">← Previous: {data.prev.lessonTitle ?? 'Lesson'}</a>
      {:else}
        <span class="nav-prev disabled">← Previous</span>
      {/if}
      {#if data.next}
        <a href={data.next.href} class="nav-next"
          >Next: {data.next.lessonTitle ?? 'Lesson'} →</a
        >
      {:else}
        <span class="nav-next disabled">Next →</span>
      {/if}
    </nav>
  </article>
</div>

<style>
  .lesson-page {
    max-width: 48rem;
    margin: 0 auto;
    padding: var(--space-8) var(--space-6);
  }

  .breadcrumbs {
    font-size: 0.8125rem;
    color: var(--text-tertiary);
    margin-bottom: var(--space-6);
  }

  .breadcrumbs a {
    color: var(--text-secondary);
    text-decoration: none;
  }

  .breadcrumbs a:hover {
    color: var(--accent);
    text-decoration: underline;
  }

  .sep {
    margin: 0 var(--space-2);
  }

  .lesson-header {
    margin-bottom: var(--space-8);
  }

  .lesson-header h1 {
    font-size: 1.75rem;
    font-weight: 700;
    margin-bottom: var(--space-4);
    line-height: 1.2;
  }

  .actions {
    margin-top: var(--space-4);
  }

  .complete-btn {
    padding: var(--space-2) var(--space-4);
    background: var(--bg-secondary);
    border: 1px solid var(--border);
    border-radius: 6px;
    font-size: 0.875rem;
    cursor: pointer;
    color: var(--text-secondary);
  }

  .complete-btn:hover {
    background: var(--bg-tertiary);
    color: var(--text-primary);
  }

  .complete-btn[aria-pressed='true'] {
    background: color-mix(in srgb, var(--success) 15%, transparent);
    border-color: var(--success);
    color: var(--success);
  }

  .lesson-body {
    margin-bottom: var(--space-12);
  }

  .coming-soon {
    color: var(--text-tertiary);
    font-style: italic;
  }

  .lesson-nav {
    display: flex;
    justify-content: space-between;
    padding-top: var(--space-8);
    border-top: 1px solid var(--border);
    gap: var(--space-4);
  }

  .nav-prev,
  .nav-next {
    font-size: 0.9375rem;
    color: var(--accent);
    text-decoration: none;
    max-width: 50%;
  }

  .nav-prev:hover,
  .nav-next:hover {
    text-decoration: underline;
  }

  .nav-prev.disabled,
  .nav-next.disabled {
    color: var(--text-tertiary);
    pointer-events: none;
  }
</style>
