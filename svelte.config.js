import adapter from '@sveltejs/adapter-vercel';
import { mdsvex } from 'mdsvex';
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
  preprocess: [
    vitePreprocess(),
    mdsvex({
      extensions: ['.md', '.svx'],
      layout: './src/lib/components/LessonLayout.svelte',
      remarkPlugins: [],
      rehypePlugins: [rehypeSlug, [rehypeAutolinkHeadings, { behavior: 'wrap' }]]
    })
  ],
  extensions: ['.svelte', '.md', '.svx'],
  kit: {
    adapter: adapter(),
    alias: {
      $lib: './src/lib',
      $content: './content'
    }
  }
};

export default config;
