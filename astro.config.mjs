// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Páginas que no deben aparecer en Google (llevan noindex en su <head>).
const noindexPages = ['/gracias-firma'];

// https://astro.build/config
export default defineConfig({
  site: 'https://www.facec.ec',
  // URLs sin barra final (https://www.facec.ec/arriendos): así salen el canonical y el sitemap.
  trailingSlash: 'never',
  integrations: [
    sitemap({
      filter: (page) => !noindexPages.includes(new URL(page).pathname.replace(/\/+$/, '')),
    }),
  ],
  vite: {
    plugins: [tailwindcss()]
  }
});
