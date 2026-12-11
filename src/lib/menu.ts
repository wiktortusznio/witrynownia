// Menu strony liczone z danych i przełączników w src/data/site.ts.
import { nawigacja, nawigacjaOferta, sections } from '../data/site';

export type Pozycja = { etykieta: string; href: string; pod?: { etykieta: string; href: string }[] };

export const podmenuOferty = nawigacjaOferta
  .filter((n) => sections[n.flaga])
  .map(({ etykieta, href }) => ({ etykieta, href }));

export const menu: Pozycja[] = [
  ...nawigacja.map((n) =>
    n.href === '/#oferta' && podmenuOferty.length
      ? { ...n, pod: [...podmenuOferty, { etykieta: 'Cennik wszystkich pakietów', href: '/#oferta' }] }
      : n,
  ),
  ...(sections.poradnik ? [{ etykieta: 'Poradnik', href: '/poradnik/' }] : []),
];
