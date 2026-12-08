// Robi zrzuty ekranu realizacji (Playwright + sharp) i zapisuje je jako WebP
// w public/zdjecia/realizacje/. Uruchom: npm run zrzuty
// Tylko wybrane projekty: ZRZUTY_TYLKO=pion npm run zrzuty   (kilka: ZRZUTY_TYLKO=pion,hairly)
// Inny adres (np. lokalna kopia): ZRZUTY_URL="http://localhost:4400/{repo}/" npm run zrzuty
import { createRequire } from 'node:module';
import { mkdir } from 'node:fs/promises';
import sharp from 'sharp';

const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require('playwright')); }
catch { ({ chromium } = require('/opt/node-tools/node_modules/playwright')); }

const OUT = new URL('../public/zdjecia/realizacje/', import.meta.url);
const WZOR = process.env.ZRZUTY_URL || 'https://wiktortusznio.github.io/{repo}/';
const PROJEKTY = [
  { klucz: 'orbyta', repo: 'orbytapage' },
  { klucz: 'hairly', repo: 'hairlypage' },
  { klucz: 'pion', repo: 'pionpage' },
];
const MAX_WYS = 7200;
const TYLKO = (process.env.ZRZUTY_TYLKO || '').split(',').map((x) => x.trim()).filter(Boolean);

async function zapisz(buf, plik, szer, maxWys) {
  let img = sharp(buf).resize({ width: szer });
  const { data, info } = await img.toBuffer({ resolveWithObject: true });
  img = sharp(data);
  if (maxWys && info.height > maxWys) img = img.extract({ left: 0, top: 0, width: info.width, height: maxWys });
  const wynik = await img.webp({ quality: 74, effort: 6 }).toFile(new URL(plik, OUT).pathname);
  console.log(`  ${plik}  ${wynik.width}×${wynik.height}  ${Math.round(wynik.size / 1024)} KB`);
}

async function przewin(page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(800);
}

await mkdir(OUT, { recursive: true });
const browser = await chromium.launch();
for (const p of PROJEKTY.filter((x) => !TYLKO.length || TYLKO.includes(x.klucz))) {
  const adres = WZOR.replace('{repo}', p.repo);
  console.log(`${p.klucz}: ${adres}`);
  const ustawienia = { reducedMotion: 'reduce' };

  const d = await browser.newPage({ ...ustawienia, viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  await d.goto(adres, { waitUntil: 'networkidle' });
  await przewin(d);
  await zapisz(await d.screenshot(), `${p.klucz}-desktop.webp`, 1440);
  await zapisz(await d.screenshot({ fullPage: true }), `${p.klucz}-full.webp`, 960, MAX_WYS);
  await d.close();

  const m = await browser.newPage({ ...ustawienia, viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await m.goto(adres, { waitUntil: 'networkidle' });
  await przewin(m);
  await zapisz(await m.screenshot(), `${p.klucz}-mobile.webp`, 780);
  await zapisz(await m.screenshot({ fullPage: true }), `${p.klucz}-mobile-full.webp`, 520, MAX_WYS);
  await m.close();
}
await browser.close();
