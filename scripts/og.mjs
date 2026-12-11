// Generuje grafikę udostępniania public/og.png (1200×630) – Facebook, LinkedIn, Messenger.
// Uruchom: npm run og   (potrzebny Playwright z przeglądarką Chromium)
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { writeFile, mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require('playwright')); } catch { ({ chromium } = require('/opt/node-tools/node_modules/playwright')); }

const root = fileURLToPath(new URL('..', import.meta.url));
const f = (p) => pathToFileURL(join(root, p)).href;

const html = `<!doctype html><html lang="pl"><meta charset="utf-8">
<link rel="stylesheet" href="${f('node_modules/@fontsource-variable/bricolage-grotesque/wght.css')}">
<link rel="stylesheet" href="${f('node_modules/@fontsource-variable/instrument-sans/wght.css')}">
<style>
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;overflow:hidden;background:#F3EDE2;color:#141B3D;font-family:'Instrument Sans Variable';position:relative}
.markiza{position:absolute;left:0;right:0;top:0;height:34px;background:repeating-linear-gradient(90deg,#2B3FE0 0 40px,#FAF7F1 40px 80px);-webkit-mask:radial-gradient(20px 14px at 20px 20px,#000 98%,transparent) 0 0/40px 34px repeat-x,linear-gradient(#000,#000) 0 0/100% 20px no-repeat}
.logo{position:absolute;left:64px;top:70px;display:flex;align-items:center;gap:14px;font-family:'Bricolage Grotesque Variable';font-weight:700;font-size:30px;letter-spacing:-.03em}
h1{position:absolute;left:64px;top:150px;font:700 92px/.98 'Bricolage Grotesque Variable';letter-spacing:-.035em;width:620px}
h1 em{color:#2B3FE0;font-style:normal;text-decoration:underline;text-decoration-color:#F0A56B;text-decoration-thickness:10px;text-underline-offset:10px;text-decoration-skip-ink:none}
.sub{position:absolute;left:64px;top:410px;font-size:24px;color:#565C74;width:560px;line-height:1.4}
.dol{position:absolute;left:64px;bottom:52px;display:flex;gap:12px}
.dol span{border:1px solid #E2D9C8;background:#fff;border-radius:99px;padding:10px 18px;font-size:19px;font-weight:540}
.dol span.a{background:#2B3FE0;color:#fff;border-color:#2B3FE0}
.lap{position:absolute;left:690px;top:150px;width:560px;background:#141B3D;border-radius:18px 18px 6px 6px;padding:10px 10px 14px;box-shadow:0 40px 80px -30px rgba(10,10,40,.45)}
.lap .p{height:24px;background:#f1f0ec;border-radius:7px 7px 0 0}
.lap img{display:block;width:100%;aspect-ratio:16/10;object-fit:cover;object-position:top}
.baza{position:absolute;left:660px;top:530px;width:620px;height:16px;background:linear-gradient(#e4e3df,#a9a8a3);border-radius:2px 2px 14px 14px}
.tel{position:absolute;left:1030px;top:290px;width:150px;background:#0c0c10;border-radius:26px;padding:6px;box-shadow:0 0 0 3px #2a2a30,0 30px 60px -20px rgba(10,10,40,.5)}
.tel img{display:block;width:100%;aspect-ratio:9/19.5;object-fit:cover;object-position:top;border-radius:20px}
</style>
<body><div class="markiza"></div>
<div class="logo"><svg width="44" height="44" viewBox="0 0 48 48" fill="none"><rect x="6.3" y="8.3" width="35.4" height="31.4" rx="6" stroke="#141B3D" stroke-width="2.6"/><path d="M7.6 14.3a4.7 4.7 0 0 1 4.7-4.7h23.4a4.7 4.7 0 0 1 4.7 4.7V18c-1.4 2.2-4 2.2-5.4 0-1.4 2.2-4 2.2-5.4 0-1.4 2.2-4 2.2-5.4 0-1.4 2.2-4 2.2-5.4 0-1.4 2.2-4 2.2-5.4 0-1.4 2.2-4 2.2-5.4 0z" fill="#2B3FE0"/><path d="M14 31.5h11" stroke="#141B3D" stroke-width="2.6" stroke-linecap="round"/><path d="M29 31.5h5" stroke="#2B3FE0" stroke-width="2.6" stroke-linecap="round"/></svg>Witrynownia</div>
<h1>Strony, które <em>sprzedają</em>.</h1>
<p class="sub">Landing page, strony sprzedażowe i strony dla sklepów internetowych. Dla małych firm i marek.</p>
<div class="dol"><span class="a">od 999 zł</span><span>gotowe w 7–14 dni</span><span>Kraków · cała Polska</span></div>
<div class="lap"><div class="p"></div><img src="${f('public/zdjecia/realizacje/orbyta-desktop.webp')}"></div><div class="baza"></div>
<div class="tel"><img src="${f('public/zdjecia/realizacje/hairly-mobile.webp')}"></div>
</body></html>`;

const dir = await mkdtemp(join(tmpdir(), 'og-'));
const plik = join(dir, 'og.html');
await writeFile(plik, html);
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.goto(pathToFileURL(plik).href, { waitUntil: 'networkidle' });
await p.waitForTimeout(500);
await p.screenshot({ path: join(root, 'public/og.png') });
await b.close();
console.log('Zapisano public/og.png');
