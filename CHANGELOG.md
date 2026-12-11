# Historia zmian

## Wersja 2 – aktualizacja (grudzień 2026)

Gałąź `aktualizacja-v2`. Wersja 1 zachowana na gałęzi `kopia-wersja-1`.
Jak cofnąć – patrz README, sekcja „Jak cofnąć aktualizację”.

### Wygląd
- Jasne, ciepłe tło „papierowe”, kolory: granat, niebieski i oszczędny akcent morelowy.
- Nowe kroje pisma: Bricolage Grotesque (nagłówki) i Instrument Sans (tekst), nadal lokalnie.
- Usunięte: rozmyte plamy w tle, animacja liter w nagłówku, efekt przechylania 3D,
  przesuwany pasek branż, ziarno na tle.
- Motyw markizy (falbanka w paski): góra kart cennika, ramki realizacji, przejścia między sekcjami.
- Realizacje pokazane w „witrynach” (ramka z markizą); zrzut przewija się powoli tylko,
  gdy jest widoczny, i stoi przy wyłączonych animacjach.
- 4 proste ilustracje liniowe (witryna, przeglądarka, telefon, lupa) i nowe ikony.

### Strona główna
- Nowa kolejność sekcji: Hero → Realizacje → Audyt → Co dostajesz → Porównanie → Cennik →
  Rozbudowa → Jak pracuję → O mnie → (Opinie – ukryte) → FAQ → Kontakt.
- Hero: formularz „Szybka wycena” (3 pola) pod przyciskami.
- Realizacje: pole `typ` (`koncepcja` / `klient`); realizacje dla klientów pokazują się pierwsze
  z etykietą „Realizacja dla klienta”.
- Nowa sekcja „Sprawdź swoją stronę”: lista 6 punktów + formularz „Darmowy mini-audyt”.
- Nowa tabela „Standard Witrynowni” (7 punktów) + informacja, że strona i domena należą do klienta.
- Cennik: karty z markizą, wiersz „Projekt indywidualny”, miejsce na zasady płatności (ukryte).
- Nowa sekcja „Możliwość rozbudowy” (blog, wersje językowe, sklep).
- „Jak pracuję”: poziomo na komputerze, pionowo na telefonie, bez przyklejania przy przewijaniu.
- Opinie: zamiast pustej sekcji – „Tu pojawią się opinie z Google” (sekcja na razie ukryta).
- FAQ: 2 nowe pytania („Czy podpisujemy umowę?” – do uzupełnienia, „Co jeśli projekt mi się nie spodoba?”).

### Nowe podstrony
- `/landing-page/`, `/strona-firmowa/`, `/strona-dla-sklepu/` – każda z własnym tytułem i opisem
  dla Google, okruszkami, danymi strukturalnymi (Service, BreadcrumbList, FAQPage),
  cennikiem pasujących pakietów, przykładem realizacji, FAQ i formularzem.
- `/poradnik/` (wyłączony) i 2 artykuły-szkice (niewidoczne w menu, mapie strony i Google).
- Menu: „Oferta” z rozwijaną listą podstron; w stopce nowa kolumna „Oferta”.

### Menu na telefonie
- Nowe menu mobilne działające w każdej przeglądarce (także starszy Safari i Samsung Internet):
  przycisk „Menu / Zamknij”, zamykanie klawiszem Esc, blokada przewijania pod spodem.

### Formularze
- Wszystkie formularze (szybka wycena, mini-audyt, kontakt) sprawdzają pola przed wysłaniem
  i pokazują komunikat przy konkretnym polu, potwierdzenie wysłania i komunikat o błędzie.
- Zabezpieczenie przed botami (ukryte pole), ten sam klucz Web3Forms.

### Bez zmian
- Domena, plik CNAME, klucz Web3Forms, ceny i dotychczasowe teksty, adresy podstron
  realizacji (`/realizacje/...`), polityka prywatności, brak cookies.

## Wersja 1
- Pierwsza wersja strony (gałąź `kopia-wersja-1`).
