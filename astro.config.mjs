// @ts-check
import { defineConfig } from 'astro/config';

import cloudflare from '@astrojs/cloudflare';

import tailwindcss from '@tailwindcss/vite';

import sitemap from '@astrojs/sitemap';
import { articles } from './src/data/ledger.ts';

const draftArticlePaths = new Set(
  articles.filter((article) => article.status === 'Draft').map((article) => `/writing/${article.slug}`),
);

// https://astro.build/config
export default defineConfig({
  site: 'https://xylar.space',

  integrations: [
    sitemap({
      filter: (page) => {
        const pathname = new URL(page).pathname.replace(/\/$/, '');
        return pathname !== '/404' && !draftArticlePaths.has(pathname);
      },
    }),
  ],

  adapter: cloudflare({
    platformProxy: {
      enabled: true
    },

    imageService: "cloudflare"
  }),

  vite: {
    plugins: [tailwindcss()]
  }
});
