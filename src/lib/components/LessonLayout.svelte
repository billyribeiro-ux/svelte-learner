<script lang="ts">
  /**
   * Default layout for mdsvex lesson content.
   * Receives frontmatter and children from the compiled markdown.
   */
  interface Props {
    title?: string;
    description?: string;
    /** Rest props from frontmatter */
    [key: string]: unknown;
  }

  let { title = 'Lesson', ...rest }: Props = $props();
</script>

<article class="lesson-content">
  {#if title}
    <h1>{title}</h1>
  {/if}
  <slot />
</article>

<style>
  .lesson-content {
    max-width: 65ch;
    margin: 0 auto;
  }

  .lesson-content :global(h1) {
    font-size: 1.75rem;
    font-weight: 700;
    margin-bottom: var(--space-6);
    line-height: 1.2;
  }

  .lesson-content :global(h2) {
    font-size: 1.25rem;
    font-weight: 600;
    margin-top: var(--space-8);
    margin-bottom: var(--space-4);
    padding-bottom: var(--space-2);
    border-bottom: 1px solid var(--border);
  }

  .lesson-content :global(h3) {
    font-size: 1.0625rem;
    font-weight: 600;
    margin-top: var(--space-6);
    margin-bottom: var(--space-2);
  }

  .lesson-content :global(p) {
    margin-bottom: var(--space-4);
    color: var(--text-secondary);
  }

  .lesson-content :global(ul),
  .lesson-content :global(ol) {
    margin-bottom: var(--space-4);
    padding-left: var(--space-6);
    color: var(--text-secondary);
  }

  .lesson-content :global(li) {
    margin-bottom: var(--space-2);
  }

  .lesson-content :global(blockquote) {
    margin: var(--space-6) 0;
    padding: var(--space-4) var(--space-6);
    border-left: 4px solid var(--accent);
    background: var(--bg-secondary);
    border-radius: 0 8px 8px 0;
    color: var(--text-secondary);
  }

  .lesson-content :global(pre) {
    margin: var(--space-4) 0;
    padding: var(--space-4);
    overflow-x: auto;
    background: var(--code-bg);
    border-radius: 8px;
    font-size: 0.875rem;
    border: 1px solid var(--border);
  }

  .lesson-content :global(code) {
    font-family: var(--font-mono);
    font-size: 0.875em;
  }

  .lesson-content :global(p code),
  .lesson-content :global(li code) {
    padding: 0.125em 0.375em;
    background: var(--code-bg);
    border-radius: 4px;
    font-size: 0.875em;
  }

  .lesson-content :global(a) {
    color: var(--accent);
    text-decoration: none;
  }

  .lesson-content :global(a:hover) {
    text-decoration: underline;
  }
</style>
