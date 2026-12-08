// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// SITE i BASE_PATH ustawia workflow GitHub Pages (.github/workflows/deploy.yml).
// Lokalnie (i po podpięciu własnej domeny) strona działa pod "/".
const site = process.env.SITE || 'https://wiktortusznio.github.io';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  build: { assets: 'assets', inlineStylesheets: 'auto' },
  integrations: [sitemap()],
  devToolbar: { enabled: false },
});
