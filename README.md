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
- `web3formsKey` – klucz formularzy. Pusty = tryb demo (pokazuje numer telefonu zamiast wysyłać).
- `sections` – włączniki sekcji i podstron (patrz niżej). `true` = widać, `false` = ukryte.

### Włączniki sekcji (`sections` w `src/data/site.ts`)
| Włącznik | Co robi | Teraz |
|---|---|---|
| `szybkaWycena` | formularz „Szybka wycena” (3 pola) w pierwszym ekranie | włączony |
| `audyt` | sekcja „Sprawdź swoją stronę” + mini-audyt | włączony |
| `porownanie` | tabela „Standard Witrynowni” + zdanie o własności strony | włączony |
| `indywidualny` | wiersz „Projekt indywidualny” w cenniku | włączony |
| `platnosci` | linijka o zasadach płatności pod cennikiem | **wyłączony** – najpierw uzupełnij tekst `cennikDodatki.platnosci` |
| `rozbudowa` | sekcja „Możliwość rozbudowy” | włączony |
| `opinie` | sekcja opinii (bez opinii pokazuje „Tu pojawią się opinie z Google”) | **wyłączony** |
| `problemy`, `pasekBranz` | stare sekcje z wersji 1 (problemy, przesuwany pasek) | wyłączone |
| `landingPage`, `stronaFirmowa`, `stronaDlaSklepu` | podstrony oferty (wyłączona = strona w ogóle się nie buduje i znika z menu) | włączone |
| `poradnik` | lista artykułów `/poradnik/` i link w menu | **wyłączony** |

Wyłączenie: zmień `true` na `false`, zapisz (na GitHubie: ołówek → **Commit changes**).
Po 1–2 minutach strona opublikuje się bez tej sekcji.

### Poradnik (artykuły)
Artykuły to pliki w `src/content/poradnik/`. Nowe są szkicami (`draft: true`): nie ma ich
w menu, na liście ani w mapie strony, a Google ich nie indeksuje. Podgląd szkicu:
`/poradnik/nazwa-pliku/` (z żółtym paskiem „SZKIC”). Po akceptacji zmień `draft: true`
na `draft: false`, a gdy będzie kilka artykułów – włącz `sections.poradnik`.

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

## Podstrony oferty
Treść podstron `/landing-page/`, `/strona-firmowa/`, `/strona-dla-sklepu/` jest w
`src/data/podstrony.ts` (tytuł dla Google, opis, „dla kogo”, „co zawiera”, pytania FAQ).
Wszystkie korzystają z jednego wzoru `src/pages/[usluga].astro` i same trafiają do mapy strony.

## Jak cofnąć aktualizację
Wersja 2 powstała na osobnej gałęzi `aktualizacja-v2`. Wersja 1 jest zachowana na gałęzi
`kopia-wersja-1` (i w znaczniku `wersja-1`, jeśli go utworzysz – patrz niżej).

**1. Zanim zatwierdzisz Pull Request** – nic nie trzeba cofać. Jeśli v2 Ci się nie podoba:
Pull Request „Aktualizacja v2” → na dole **Close pull request**. Na stronie nic się nie zmieni.

**2. Po zatwierdzeniu (merge)** – najprościej:
Pull Request „Aktualizacja v2” → na dole przycisk **Revert** → **Create pull request** →
**Merge pull request**. Po 1–2 minutach wróci wersja 1.

**3. Awaryjnie – przywrócenie wersji 1 w całości** (gdy Revert nie zadziała):
w zakładce **Code** wybierz gałąź `kopia-wersja-1` → **Contribute / Compare** → otwórz
Pull Request do `main` z tytułem „Powrót do wersji 1” i zatwierdź go. W razie problemu
napisz do mnie (Claude) – przywrócę stan z `kopia-wersja-1`.

**Znacznik `wersja-1`.** Nie mogłem go wysłać na GitHuba (brak uprawnień), więc utwórz go
sam, zanim zatwierdzisz v2: **Releases** → **Draft a new release** → **Choose a tag** →
wpisz `wersja-1` → **Create new tag** → *Target*: `main` → **Publish release**.

**4. Wyłączenie jednej sekcji** zamiast cofania wszystkiego: w `src/data/site.ts`
zmień jej włącznik w `sections` na `false` (tabela wyżej).

## Co jest gdzie (dla ciekawych)
- `src/components/` – sekcje strony (Hero, Witryna, Realizacje, Audyt, Porownanie, Cennik, Proces, Faq, Kontakt…)
- `src/components/Ilustracja.astro` – rysunki liniowe (witryna, przeglądarka, telefon, lupa)
- `src/scripts/efekty.ts` – menu, formularze (sprawdzanie pól), animacje i interakcje (wszystko działa też bez JS i przy wyłączonych animacjach)
- `src/integrations/typografia.mjs` – polska typografia (sierotki, myślniki) przy budowaniu
- `scripts/zrzuty.mjs`, `scripts/og.mjs` – automatyczne zrzuty i grafika OG
