<script lang="ts">
  interface Props {
    command: string;
    output?: string;
    prompt?: string;
  }

  let { command, output = '', prompt = '$' }: Props = $props();

  let copied = $state(false);

  async function copyToClipboard(): Promise<void> {
    try {
      await navigator.clipboard.writeText(command);
      copied = true;
      setTimeout(() => (copied = false), 2000);
    } catch {
      copied = false;
    }
  }
</script>

<div class="terminal-block" role="region" aria-label="Terminal command">
  <div class="header">
    <span class="label">Terminal</span>
    <button
      type="button"
      class="copy-btn"
      onclick={copyToClipboard}
      aria-label="Copy command to clipboard"
    >
      {copied ? 'Copied!' : 'Copy'}
    </button>
  </div>
  <div class="content">
    <div class="command-line">
      <span class="prompt">{prompt}</span>
      <span class="command">{command}</span>
    </div>
    {#if output}
      <pre class="output">{output}</pre>
    {/if}
  </div>
</div>

<style>
  .terminal-block {
    background: var(--terminal-bg);
    color: var(--terminal-text);
    border-radius: 8px;
    overflow: hidden;
    margin: var(--space-4) 0;
    font-family: var(--font-mono);
    font-size: 0.875rem;
  }

  .header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: var(--space-2) var(--space-4);
    background: rgba(255, 255, 255, 0.05);
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  }

  .label {
    color: var(--text-tertiary);
    font-size: 0.75rem;
  }

  .copy-btn {
    background: rgba(255, 255, 255, 0.1);
    border: none;
    padding: var(--space-1) var(--space-2);
    border-radius: 6px;
    font-size: 0.75rem;
    cursor: pointer;
    color: inherit;
  }

  .copy-btn:hover {
    background: rgba(255, 255, 255, 0.15);
  }

  .content {
    padding: var(--space-4);
  }

  .command-line {
    margin-bottom: var(--space-2);
  }

  .prompt {
    color: #7ee787;
    margin-right: var(--space-2);
  }

  .output {
    margin: var(--space-2) 0 0;
    color: var(--text-tertiary);
    font-size: 0.8125rem;
    white-space: pre-wrap;
  }
</style>
