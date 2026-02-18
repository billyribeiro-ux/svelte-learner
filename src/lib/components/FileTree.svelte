<script lang="ts">
  interface FileNode {
    name: string;
    type: 'file' | 'folder';
    children?: FileNode[];
  }

  interface Props {
    /** Root name (e.g. project name) */
    root?: string;
    structure: FileNode[];
  }

  let { root = 'project', structure }: Props = $props();
</script>

<div class="file-tree" role="tree" aria-label="Project structure">
  <div class="root">{root}/</div>
  <ul class="tree">
    {#each structure as node}
      <li class="node">
        {#if node.type === 'folder'}
          <span class="folder" aria-label="Folder {node.name}">📁 {node.name}/</span>
          {#if node.children && node.children.length > 0}
            <ul class="children">
              {#each node.children as child}
                <li class="node">
                  {#if child.type === 'folder'}
                    <span class="folder">📁 {child.name}/</span>
                    {#if child.children && child.children.length > 0}
                      <ul class="children">
                        {#each child.children as grandchild}
                          <li class="node">
                            <span class="file">{grandchild.name}</span>
                          </li>
                        {/each}
                      </ul>
                    {/if}
                  {:else}
                    <span class="file">{child.name}</span>
                  {/if}
                </li>
              {/each}
            </ul>
          {/if}
        {:else}
          <span class="file">{node.name}</span>
        {/if}
      </li>
    {/each}
  </ul>
</div>

<style>
  .file-tree {
    background: var(--code-bg);
    border: 1px solid var(--border);
    border-radius: 8px;
    padding: var(--space-4);
    margin: var(--space-4) 0;
    font-family: var(--font-mono);
    font-size: 0.875rem;
  }

  .root {
    font-weight: 600;
    color: var(--text-primary);
    margin-bottom: var(--space-2);
  }

  .tree {
    list-style: none;
    margin: 0;
    padding: 0;
  }

  .node {
    margin: 0;
    padding: 0;
  }

  .children {
    list-style: none;
    margin: 0;
    padding-left: var(--space-6);
  }

  .folder {
    color: var(--accent);
    display: block;
    padding: var(--space-1) 0;
  }

  .file {
    color: var(--text-secondary);
    display: block;
    padding: var(--space-1) 0;
  }
</style>
