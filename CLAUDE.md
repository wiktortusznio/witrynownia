# witrynownia
# Zasady pracy nad stronami (CLAUDE.md)

Budujesz strony internetowe dla małych firm. Właściciel projektu nie jest programistą:
tłumacz krótko i po polsku, bez żargonu. Komunikacja, commity i treści strony: po polsku.

## Technologia
- Astro (najnowsza stabilna wersja 5.x), czysty CSS, minimum zależności. Nie dodawaj
  frameworków (React, Tailwind itd.) bez wyraźnej prośby.
- Czcionki hostowane lokalnie przez pakiety `@fontsource/*` (nie Google Fonts z CDN – RODO).
- Wszystkie dane firmy w jednym pliku: `src/data/site.ts` (nazwa, telefon, e-mail, adres,
  godziny, usługi, ceny). Komponenty biorą dane stamtąd, nie wpisuj ich na sztywno.
- Linki wewnętrzne i ścieżki do plików zawsze przez helper uwzględniający `import.meta.env.BASE_URL`
  (strona działa też pod podkatalogiem GitHub Pages, np. `/nazwa-repo/`).
- Publikacja: GitHub Pages przez `.github/workflows/deploy.yml` (build na push do `main`,
  `SITE` i `BASE_PATH` ustawiane w workflow, czytane w `astro.config.mjs`).
  Jeśli nie możesz wypchnąć pliku z `.github/workflows/`, zapisz go jako `deploy-workflow.yml`
  w katalogu głównym i napisz właścicielowi, że trzeba go dodać ręcznie na GitHubie.

## Projektowanie
- Najpierw telefon (od 360 px), potem tablet i komputer. Na telefonie przycisk głównej akcji
  (zadzwoń / zarezerwuj) zawsze łatwo dostępny.
- Każda strona ma własny, przemyślany charakter wizualny dopasowany do branży. Unikaj
  szablonowego wyglądu: generycznych gradientów, ikon emoji, stockowych układów „3 kafelki z ikonką”.
- Spójny system: zmienne CSS na kolory, odstępy, promienie, cienie. Maksymalnie 2 kroje pisma.
- Animacje subtelne, z obsługą `prefers-reduced-motion`.
- Dostępność: kontrast min. 4.5:1 dla tekstu, widoczny focus, etykiety pól formularzy,
  sensowne `alt`, nawigacja klawiaturą, `lang="pl"`.

## Treść i uczciwość
- Nie wymyślaj faktów o prawdziwej firmie. Braki oznaczaj jako `[DO UZUPEŁNIENIA]`
  (wyróżnione wizualnie na stronie).
- Strony demo dla fikcyjnych marek: w stopce i w meta opisie informacja
  „Projekt koncepcyjny – marka fikcyjna”. Dane kontaktowe wyraźnie przykładowe.
- Nigdy nie twórz fałszywych opinii klientów, ocen ani logotypów prawdziwych firm.
  Zamiast tego sekcja-zaślepka „Tu pojawią się opinie z Google”.
- Teksty krótkie, konkretne, językiem korzyści klienta. Bez lania wody i superlatyw.

## Zdjęcia
- Zdjęcia w `public/zdjecia/`, format WebP, rozmiary 800 i 1600 px, `width`/`height`,
  `loading="lazy"` poza pierwszym ekranem.
- Jeśli brak zdjęć: zrób eleganckie ramki-zaślepki z opisem, co ma się tam znaleźć,
  i dopisz do `ZDJECIA.md` listę potrzebnych plików (nazwa pliku, proporcje, opis
  i gotowy prompt do wygenerowania obrazu w Gemini). Nie pobieraj zdjęć z internetu.

## SEO
- Unikalny `<title>` i `meta description` na każdej podstronie, jeden `<h1>`, logiczne nagłówki.
- Open Graph, canonical, favicon, dane strukturalne schema.org (typ firmy, adres, godziny).
- Na wersjach demo `site.demo = true` → `<meta name="robots" content="noindex">`.

## Formularze
- Web3Forms: klucz w `site.ts`. Pusty klucz = tryb demo (formularz nic nie wysyła,
  pokazuje komunikat z numerem telefonu). Zgoda RODO i link do polityki prywatności.

## Zanim powiesz, że skończone
1. `npm run build` przechodzi bez błędów i ostrzeżeń.
2. Zrzuty ekranu (Playwright, jeśli dostępny) w szerokości 390 px i 1440 px; obejrzyj je
   i popraw to, co wygląda źle (przepełnienia, rozjechane odstępy, nieczytelny tekst).
3. Sprawdź linki wewnętrzne i działanie pod podkatalogiem (`BASE_PATH`).
4. Krótko podsumuj po polsku: co zrobiono, co jest `[DO UZUPEŁNIENIA]`, co dalej.
