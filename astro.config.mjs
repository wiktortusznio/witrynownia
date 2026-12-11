// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import typografia from './src/integrations/typografia.mjs';
import { readdirSync, readFileSync, existsSync } from 'node:fs';

// SITE i BASE_PATH ustawia workflow GitHub Pages (.github/workflows/deploy.yml).
// Lokalnie (i po podpięciu własnej domeny) strona działa pod "/".
const site = process.env.SITE || 'https://witrynownia.com';
const base = process.env.BASE_PATH || '/';

// Szkice poradnika (draft: true) nie trafiają do mapy strony.
const katalogPoradnika = './src/content/poradnik';
const szkice = existsSync(katalogPoradnika)
  ? readdirSync(katalogPoradnika)
      .filter((f) => f.endsWith('.md') && !/^draft:\s*false\s*$/m.test(readFileSync(`${katalogPoradnika}/${f}`, 'utf8')))
      .map((f) => f.replace(/\.md$/, ''))
  : [];
const ukryte = (strona) =>
  /\/(404|dziekuje)\/?$/.test(strona) || szkice.some((s) => strona.replace(/\/$/, '').endsWith(`/poradnik/${s}`));

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  build: { assets: 'assets', inlineStylesheets: 'auto' },
  integrations: [
    sitemap({ filter: (strona) => !ukryte(strona) }),
    typografia(),
  ],
  devToolbar: { enabled: false },
});
