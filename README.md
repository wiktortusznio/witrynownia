# Witrynownia – strona wizytówka

Strona sprzedażowa Witrynowni: landing page, strony sprzedażowe i strony dla sklepów internetowych.
Astro 5, czysty CSS, lekki własny JavaScript (bez bibliotek), czcionki lokalnie (RODO), bez cookies.

## Gdzie co zmieniać

| Co | Plik |
|---|---|
| Telefon, e-mail, ceny, pakiety, FAQ, teksty sekcji, przełączniki | `src/data/site.ts` |
| Realizacje (projekty koncepcyjne i przyszłe projekty klientów) | `src/data/realizacje.ts` |
| Zdjęcia i zrzuty ekranu | `public/zdjecia/` – instrukcja w `ZDJECIA.md` |
| Kolory, odstępy, czcionki | `src/styles/global.css` (zmienne na górze) |

Znaczniki **[DO UZUPEŁNIENIA]** i **[DO POTWIERDZENIA]** są na stronie podświetlone na żółto.
Gdy wpiszesz prawdziwą informację, usuń znacznik z tekstu w `site.ts`.

### Przełączniki w `src/data/site.ts`
- `indexable: true` – strona widoczna dla Google (`false` = ukryta, noindex).
- `pokazOpinie: false` – sekcja opinii ukryta. Włącz, gdy wpiszesz prawdziwe opinie do `opinie`.
- `web3formsKey: ''` – pusty = formularz w trybie demo (pokazuje numer telefonu zamiast wysyłać).
- `flagi.heroInteraktywne: true` – górna sekcja z ruchomą sceną „Żywa witryna”
  (granatowe tło, kształty reagują na kursor). `false` = poprzednia, jasna sekcja startowa.
- `flagi.opinieWHero: false` – miejsce na ocenę z Google pod przyciskami. Włącz dopiero,
  gdy wpiszesz prawdziwą ocenę i link w `opinieGoogle`.

### Jak cofnąć interaktywne hero
1. Najprościej: w `src/data/site.ts` ustaw `heroInteraktywne: false` i zapisz (commit na `main`).
2. Całkowicie: na GitHubie otwórz scalony PR „Interaktywne hero” i kliknij **Revert**.

## Formularz (Web3Forms – za darmo)
1. Wejdź na https://web3forms.com, wpisz `kontakt@witrynownia.com`, odbierz klucz z maila.
2. Wklej go w `src/data/site.ts` → `web3formsKey: 'twój-klucz'`.
3. Gotowe – wiadomości z formularza trafią na tę skrzynkę.

## Publikacja na GitHub Pages
Strona publikuje się sama po każdej zmianie na gałęzi `main` (plik `.github/workflows/deploy.yml`).

Pierwsze uruchomienie (raz):
1. Na GitHubie wejdź w repozytorium → **Settings** → **Pages**.
2. W polu **Source** wybierz **GitHub Actions**.
3. Połącz zmiany z gałęzią `main` (np. zatwierdź Pull Request).
4. Po 1–2 minutach strona będzie pod adresem: **https://wiktortusznio.github.io/witrynownia/**
   (postęp widać w zakładce **Actions**).

## Własna domena witrynownia.com
Gdy kupisz domenę:
1. Utwórz plik `public/CNAME` z jedną linią: `witrynownia.com`
2. W `.github/workflows/deploy.yml` zmień w kroku *Build*:
   ```yaml
   SITE: https://witrynownia.com
   BASE_PATH: /
   ```
3. U rejestratora domeny ustaw rekordy DNS:
   - 4 rekordy **A** dla `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - rekord **CNAME** dla `www`: `wiktortusznio.github.io`
4. Na GitHubie: **Settings → Pages → Custom domain** wpisz `witrynownia.com`, zapisz,
   a gdy się pojawi – zaznacz **Enforce HTTPS**.
5. W `src/data/site.ts` ustaw `indexable: true` – strona zacznie być widoczna w Google.
6. (Opcjonalnie) Dodaj stronę w Google Search Console i zgłoś mapę: `https://witrynownia.com/sitemap-index.xml`.

Wszystkie linki w kodzie idą przez helper `url()` (`src/lib/url.ts`), więc strona działa
zarówno pod podkatalogiem `/witrynownia/`, jak i pod samą domeną – bez innych zmian.

## Praca lokalna
```bash
npm install
npm run dev      # podgląd na http://localhost:4321
npm run build    # wersja produkcyjna w folderze dist/
npm run zrzuty   # odświeżenie zrzutów realizacji (Playwright)
npm run og       # odświeżenie grafiki udostępniania public/og.png
```

## Dodawanie podstron (np. /landing-page, /strona-dla-sklepu)
Utwórz plik w `src/pages/`, np. `src/pages/landing-page.astro`, i użyj układu `Base`
oraz gotowych sekcji (`Realizacje`, `Cennik`, `Faq`, `Kontakt`…) z `src/components/`.
Podstrona sama trafi do mapy strony (sitemap).

## Co jest gdzie (dla ciekawych)
- `src/components/` – sekcje strony (Hero, Mockup, Realizacje, Cennik, Proces, Faq, Kontakt…)
- `src/scripts/efekty.ts` – animacje i interakcje (wszystko działa też bez JS i przy wyłączonych animacjach)
- `src/integrations/typografia.mjs` – polska typografia (sierotki, myślniki) przy budowaniu
- `scripts/zrzuty.mjs`, `scripts/og.mjs` – automatyczne zrzuty i grafika OG
