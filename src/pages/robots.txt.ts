import type { APIRoute } from 'astro';
import { SITE_CONFIG } from '../data/site';

export const GET: APIRoute = () => {
  const isIndexable = SITE_CONFIG.isIndexable;
  const body = isIndexable
    ? [
        'User-agent: *',
        'Allow: /',
        'Disallow: /search/',
        '',
        `Sitemap: ${SITE_CONFIG.url}/sitemap-index.xml`,
      ].join('\n')
    : [
        '# Preview environment — indexing disabled',
        'User-agent: *',
        'Allow: /',
        '',
        `Sitemap: ${SITE_CONFIG.url}/sitemap-index.xml`,
      ].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
