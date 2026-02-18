<script lang="ts">
  interface Props {
    title?: string;
    description?: string;
    image?: string;
    /** Canonical URL for the page */
    url?: string;
    type?: 'website' | 'article';
    /** Author for E-E-A-T (Google Feb 2026) */
    author?: { name: string; url?: string };
  }

  let {
    title = 'Svelte 5 & SvelteKit Course',
    description = 'Learn Svelte 5 and SvelteKit from scratch — from absolute beginner to deploying your first professional marketing site.',
    image,
    url,
    type = 'website',
    author
  }: Props = $props();

  const siteUrl = $derived(
    typeof globalThis !== 'undefined' && globalThis.document?.location?.origin
      ? document.location.origin
      : 'https://svelte-course.example.com'
  );
  const fullUrl = $derived(url ? (url.startsWith('http') ? url : `${siteUrl}${url}`) : siteUrl);
  const fullImage = $derived(
    image ? (image.startsWith('http') ? image : `${siteUrl}${image}`) : `${siteUrl}/og-image.png`
  );
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  {#if author}
    <meta name="author" content={author.name} />
    {#if author.url}
      <link rel="author" href={author.url} />
    {/if}
  {/if}
  <link rel="canonical" href={fullUrl} />

  <!-- Open Graph -->
  <meta property="og:type" content={type} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:url" content={fullUrl} />
  <meta property="og:image" content={fullImage} />
  <meta property="og:site_name" content="Svelte Course" />

  <!-- Twitter -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={title} />
  <meta name="twitter:description" content={description} />
  {#if author}
    <meta name="twitter:creator" content={author.name} />
  {/if}
</svelte:head>
