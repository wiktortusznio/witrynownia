// Polska typografia po zbudowaniu strony:
// – jednoliterowe spójniki i przyimki (a, i, o, u, w, z) nie zostają na końcu linii,
// – myślnik „–” nie zaczyna nowej linii,
// – „e-mail” nie łamie się na dywizie.
// Zmienia tylko tekst widoczny na stronie (pomija znaczniki, skrypty i style).
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const NBSP = ' ';
const WJ = '⁠';
const BLOKI = /(<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<!--[\s\S]*?-->|<[^>]+>)/gi;

function popraw(tekst) {
  let t = tekst;
  for (let i = 0; i < 2; i++) t = t.replace(/(^|[\s(„>])([aiouwzAIOUWZ])\s+/g, `$1$2${NBSP}`);
  t = t.replace(/ +– /g, `${NBSP}– `);
  t = t.replace(/\b([eE])-mail/g, `$1-${WJ}mail`);
  return t;
}

async function* pliki(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* pliki(p);
    else if (e.name.endsWith('.html')) yield p;
  }
}

export default function typografia() {
  return {
    name: 'typografia-pl',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        for await (const plik of pliki(fileURLToPath(dir))) {
          const html = await readFile(plik, 'utf8');
          const wynik = html.split(BLOKI).map((cz, i) => (i % 2 === 1 ? cz : popraw(cz))).join('');
          if (wynik !== html) await writeFile(plik, wynik);
        }
      },
    },
  };
}
