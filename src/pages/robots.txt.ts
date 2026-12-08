// robots.txt – generowany przy budowaniu. Dopóki site.indexable = false,
// strona ma dodatkowo <meta name="robots" content="noindex"> na każdej podstronie.
import type { APIRoute } from 'astro';
import { site } from '../data/site';

export const GET: APIRoute = ({ site: adres }) => {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const mapa = new URL(`${base}/sitemap-index.xml`, adres).href;
  const tresc = site.indexable
    ? `User-agent: *\nAllow: /\n\nSitemap: ${mapa}\n`
    : `# Strona jeszcze nie jest indeksowana (site.indexable = false w src/data/site.ts)\nUser-agent: *\nAllow: /\n\nSitemap: ${mapa}\n`;
  return new Response(tresc, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
