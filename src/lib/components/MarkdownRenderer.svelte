<script lang="ts">
  import { marked } from 'marked';
  import CodeBlock from './CodeBlock.svelte';
  import TerminalBlock from './TerminalBlock.svelte';

  interface Props {
    content: string;
  }

  let { content }: Props = $props();

  type Segment =
    | { type: 'markdown'; content: string }
    | {
        type: 'code';
        code: string;
        lang: string;
        meta?: string;
      };

  const segments = $derived(parseSegments(content));

  function parseSegments(text: string): Segment[] {
    const result: Segment[] = [];
    const fence = /^```(\w*)\s*(.*?)\s*$/;
    let remaining = text;

    while (remaining.length > 0) {
      const match = remaining.match(/^```/m);
      if (!match || match.index === undefined) {
        result.push({ type: 'markdown', content: remaining });
        break;
      }
      const before = remaining.slice(0, match.index);
      if (before.trim()) {
        result.push({ type: 'markdown', content: before });
      }
      remaining = remaining.slice(match.index);
      const headMatch = remaining.match(fence);
      if (!headMatch) {
        result.push({ type: 'markdown', content: remaining });
        break;
      }
      const lang = headMatch[1] || 'text';
      const meta = headMatch[2]?.trim() || '';
      remaining = remaining.slice(headMatch[0].length);
      const endMatch = remaining.match(/^```/m);
      if (!endMatch || endMatch.index === undefined) {
        result.push({ type: 'markdown', content: remaining });
        break;
      }
      const code = remaining.slice(0, endMatch.index).trimEnd();
      remaining = remaining.slice(endMatch.index + 3);
      result.push({ type: 'code', code, lang, meta });
    }
    return result;
  }

  function parseMeta(meta: string): { filename?: string; highlight?: number[] } {
    const filenameMatch = meta.match(/filename=["']([^"']+)["']/);
    const highlightMatch = meta.match(/highlight=([\d,\s]+)/);
    return {
      filename: filenameMatch?.[1],
      highlight: highlightMatch
        ? highlightMatch[1]
            .split(',')
            .map((n) => parseInt(n.trim(), 10))
            .filter((n) => !isNaN(n))
        : undefined
    };
  }
</script>

<div class="markdown">
  {#each segments as segment}
    {#if segment.type === 'markdown'}
      {@html marked.parse(segment.content)}
    {:else}
      {#if segment.lang === 'terminal' || segment.lang === 'bash' || segment.lang === 'sh'}
        {@const lines = segment.code.split('\n')}
        {@const cmdLine = lines.find((l) => /^[\$%>]/.test(l)) ?? lines[0]}
        {@const prompt = cmdLine?.match(/^[\$%>]+/)?.[0] ?? '$'}
        {@const command = (cmdLine ?? '').replace(/^[\$%>]\s*/, '')}
        {@const output = lines
          .filter((l) => !/^[\$%>]/.test(l))
          .join('\n')
          .trim()}
        <TerminalBlock command={command} output={output || undefined} prompt={prompt} />
      {:else}
        {@const { filename, highlight } = parseMeta(segment.meta ?? '')}
        <CodeBlock
          code={segment.code}
          language={segment.lang || 'text'}
          filename={filename}
          highlightLines={highlight ?? []}
        />
      {/if}
    {/if}
  {/each}
</div>

<style>
  .markdown :global(h1) {
    font-size: 1.75rem;
    font-weight: 700;
    margin-bottom: var(--space-6);
    line-height: 1.2;
  }

  .markdown :global(h2) {
    font-size: 1.25rem;
    font-weight: 600;
    margin-top: var(--space-8);
    margin-bottom: var(--space-4);
    padding-bottom: var(--space-2);
    border-bottom: 1px solid var(--border);
  }

  .markdown :global(h3) {
    font-size: 1.0625rem;
    font-weight: 600;
    margin-top: var(--space-6);
    margin-bottom: var(--space-2);
  }

  .markdown :global(p) {
    margin-bottom: var(--space-4);
    color: var(--text-secondary);
    line-height: 1.6;
  }

  .markdown :global(ul),
  .markdown :global(ol) {
    margin-bottom: var(--space-4);
    padding-left: var(--space-6);
    color: var(--text-secondary);
  }

  .markdown :global(li) {
    margin-bottom: var(--space-2);
  }

  .markdown :global(blockquote) {
    margin: var(--space-6) 0;
    padding: var(--space-4) var(--space-6);
    border-left: 4px solid var(--accent);
    background: var(--bg-secondary);
    border-radius: 0 8px 8px 0;
    color: var(--text-secondary);
  }

  .markdown :global(a) {
    color: var(--accent);
    text-decoration: none;
  }

  .markdown :global(a:hover) {
    text-decoration: underline;
  }

  .markdown :global(strong) {
    font-weight: 600;
    color: var(--text-primary);
  }

  .markdown :global(code) {
    font-family: var(--font-mono);
    font-size: 0.875em;
    padding: 0.125em 0.375em;
    background: var(--code-bg);
    border-radius: 4px;
  }

  .markdown :global(pre) {
    margin: var(--space-4) 0;
  }
</style>
