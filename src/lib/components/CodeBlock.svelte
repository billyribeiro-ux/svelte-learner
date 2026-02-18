<script lang="ts">
  interface Props {
    code: string;
    language?: string;
    filename?: string;
    diff?: boolean;
    /** Lines to highlight as changed (1-indexed) */
    highlightLines?: number[];
  }

  let { code, language = 'text', filename, diff = false, highlightLines = [] }: Props = $props();

  let copied = $state(false);

  async function copyToClipboard(): Promise<void> {
    try {
      await navigator.clipboard.writeText(code);
      copied = true;
      setTimeout(() => (copied = false), 2000);
    } catch {
      copied = false;
    }
  }

  const lines = $derived(code.split('\n'));
</script>

<div class="code-block" data-diff={diff}>
  <div class="header">
    {#if filename}
      <span class="filename">{filename}</span>
    {/if}
    <button
      type="button"
      class="copy-btn"
      onclick={copyToClipboard}
      aria-label="Copy code to clipboard"
    >
      {copied ? 'Copied!' : 'Copy'}
    </button>
  </div>
  <pre class="code"><code class="language-{language}">{#each lines as line, i}<span class="line" class:line-highlight={highlightLines.includes(i + 1)}>{line || '\u00A0'}</span>
{/each}</code></pre>
</div>

<style>
  .code-block {
    --code-bg: var(--code-bg);
    background: var(--code-bg);
    border-radius: 8px;
    border: 1px solid var(--border);
    overflow: hidden;
    margin: var(--space-4) 0;
  }

  .header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: var(--space-2) var(--space-4);
    background: color-mix(in srgb, var(--code-bg) 90%, var(--border));
    border-bottom: 1px solid var(--border);
    font-size: 0.8125rem;
    font-family: var(--font-mono);
  }

  .filename {
    color: var(--text-secondary);
  }

  .copy-btn {
    background: transparent;
    border: 1px solid var(--border);
    padding: var(--space-1) var(--space-2);
    border-radius: 6px;
    font-size: 0.75rem;
    cursor: pointer;
    color: var(--text-secondary);
  }

  .copy-btn:hover {
    background: var(--bg-tertiary);
    color: var(--text-primary);
  }

  .copy-btn:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }

  .code {
    margin: 0;
    padding: var(--space-4);
    overflow-x: auto;
    font-size: 0.875rem;
    line-height: 1.6;
  }

  .code :global(code) {
    font-family: var(--font-mono);
    background: none;
    padding: 0;
  }

  .line {
    display: block;
  }

  .line-highlight {
    background: color-mix(in srgb, var(--accent) 15%, transparent);
  }
</style>
