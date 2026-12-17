import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE_CONFIG } from '../data/site';

export async function GET() {
  const articles = await getCollection('knowledge');
  return rss({
    title: `${SITE_CONFIG.name}（${SITE_CONFIG.domain}）`,
    description: SITE_CONFIG.description,
    site: SITE_CONFIG.url,
    items: articles.map((post) => ({
      title: post.data.title,
      pubDate: new Date(post.data.publishedAt),
      description: post.data.description,
      link: `/knowledge/${post.id}/`,
    })),
    customData: '<language>zh-cn</language>',
  });
}
