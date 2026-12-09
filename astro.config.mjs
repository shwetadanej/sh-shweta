// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// SITE_URL: the full address the site will live at (e.g. https://shweta.seahawkmedia.com)
// BASE_PATH: only for GitHub Pages project sites, e.g. "/shweta-site". Leave empty otherwise.
export default defineConfig({
  site: process.env.SITE_URL || 'https://shwetadanej.github.io',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  build: { inlineStylesheets: 'always' },
});
