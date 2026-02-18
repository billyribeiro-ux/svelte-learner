import { CURRICULUM } from '$lib/data/curriculum';

export const prerender = true;

export async function GET({ url }) {
  const base = url.origin;
  const paths: string[] = ['/'];

  for (const phase of CURRICULUM) {
    paths.push(`/${phase.id}`);
    for (const module of phase.modules) {
      for (const lesson of module.lessons) {
        paths.push(`/${phase.id}/module/${module.id}/lesson/${lesson.slug}`);
      }
    }
  }

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths
  .map(
    (path) => `  <url>
    <loc>${base}${path}</loc>
    <changefreq>weekly</changefreq>
    <priority>${path === '/' ? '1.0' : '0.8'}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

  return new Response(sitemap, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'max-age=3600'
    }
  });
}
