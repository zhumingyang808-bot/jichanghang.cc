import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const isIndexable = process.env.PUBLIC_INDEXABLE === 'true';

export default defineConfig({
  site: 'https://jichanghang.cc',
  trailingSlash: 'always',
  output: 'static',
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => {
        if (!isIndexable) return true;
        const excluded = ['/search/', '/404/'];
        return !excluded.some((p) => page.endsWith(p));
      },
      serialize(item) {
        item.lastmod = '2026-12-16T00:00:00.000Z';
        return item;
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
