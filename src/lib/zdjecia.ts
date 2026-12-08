// Sprawdza przy budowaniu strony, czy plik zdjęcia istnieje w public/, i odczytuje
// jego wymiary. Brak pliku = komponent pokazuje elegancką zaślepkę.
// Dzięki temu po wgraniu zdjęcia pod właściwą nazwą pojawia się ono bez zmian w kodzie.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { url } from './url';

export type Zdjecie = { src: string; width: number; height: number; plik: string };
const cache = new Map<string, Zdjecie | null>();

export async function zdjecie(sciezka: string): Promise<Zdjecie | null> {
  if (cache.has(sciezka)) return cache.get(sciezka)!;
  const pelna = path.join(process.cwd(), 'public', sciezka);
  let wynik: Zdjecie | null = null;
  if (fs.existsSync(pelna)) {
    const m = await sharp(pelna).metadata();
    if (m.width && m.height) wynik = { src: url(sciezka), width: m.width, height: m.height, plik: sciezka };
  }
  cache.set(sciezka, wynik);
  return wynik;
}

export type ZrzutyRealizacji = {
  desktop: Zdjecie | null;
  mobile: Zdjecie | null;
  full: Zdjecie | null;
  mobileFull: Zdjecie | null;
};

export async function zrzuty(klucz: string): Promise<ZrzutyRealizacji> {
  const p = (s: string) => zdjecie(`zdjecia/realizacje/${klucz}-${s}.webp`);
  const [desktop, mobile, full, mobileFull] = await Promise.all([p('desktop'), p('mobile'), p('full'), p('mobile-full')]);
  return { desktop, mobile, full, mobileFull };
}
