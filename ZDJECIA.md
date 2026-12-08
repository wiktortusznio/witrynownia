# Zdjęcia i zrzuty ekranu

Wszystkie pliki trafiają do `public/zdjecia/`. Format **WebP**.
Strona sama sprawdza przy budowaniu, czy plik istnieje – jeśli go nie ma, pokazuje elegancką
zaślepkę. Wystarczy wgrać plik pod dokładnie tą nazwą, bez zmian w kodzie.

## 1. Twoje zdjęcie (sekcja „O mnie”) – DO ZROBIENIA

| Plik | Proporcje | Rozmiar |
|---|---|---|
| `public/zdjecia/wiktor.webp` | pionowe 4:5 | ok. 960 × 1200 px |

Najlepiej prawdziwe zdjęcie: naturalne światło (przy oknie), neutralne tło, spokojny uśmiech,
ubranie bez dużych napisów. Może być zrobione dobrym telefonem w trybie portretowym.
Zamiana na WebP: np. https://squoosh.app (jakość ok. 80).

## 2. Zrzuty ekranu realizacji – GOTOWE

Zrobione automatycznie skryptem (`npm run zrzuty`) z Twoich stron demo:

| Plik | Co to jest | Wymiary |
|---|---|---|
| `realizacje/orbyta-desktop.webp` | pierwszy ekran na komputerze | 1440 × 900 |
| `realizacje/orbyta-mobile.webp` | pierwszy ekran na telefonie | 780 × 1688 (390 × 844 w jakości Retina) |
| `realizacje/orbyta-full.webp` | cała strona na komputerze (do przewijania w mockupie) | szer. 960, maks. wys. 7200 |
| `realizacje/orbyta-mobile-full.webp` | cała strona na telefonie (do przewijania w telefonie) | szer. 520, maks. wys. 7200 |

To samo dla `hairly-…` i `pion-…`.

### Jak odświeżyć zrzuty po zmianach w demo
```bash
npm run zrzuty
```
Tylko jeden projekt: `ZRZUTY_TYLKO=pion npm run zrzuty`
(potrzebny Playwright: `npx playwright install chromium`)

### Jak zrobić zrzut ręcznie w Chrome (gdy skrypt nie działa)
1. Otwórz stronę demo w Chrome.
2. Naciśnij `F12` (narzędzia deweloperskie), potem `Ctrl+Shift+M` (tryb urządzenia).
3. Na górze ustaw wymiary: **1440 × 900** (komputer) albo **390 × 844** (telefon).
4. Kliknij menu „⋮” na pasku trybu urządzenia → **Capture screenshot** (pierwszy ekran)
   albo **Capture full size screenshot** (cała strona).
5. Zamień plik PNG na WebP (https://squoosh.app, jakość ok. 75) i nazwij jak w tabeli.
6. Wgraj do `public/zdjecia/realizacje/`.

## 3. Nowa realizacja klienta
1. Dopisz projekt w `src/data/realizacje.ts` (skopiuj istniejący obiekt, ustaw `rodzaj: 'klient'`
   – pojawi się etykieta „Realizacja”).
2. Wgraj 4 zrzuty: `{klucz}-desktop.webp`, `{klucz}-mobile.webp`, `{klucz}-full.webp`,
   `{klucz}-mobile-full.webp`.

## 4. Grafika udostępniania
`public/og.png` (1200 × 630) – generowana skryptem `npm run og`.
