# Historia zmian

## Wersja 2.1 – poprawki (grudzień 2026)

Gałąź `aktualizacja-v2-1`. Punkt powrotu do v2: znacznik `wersja-2`.

### Przywrócone z wersji 1 (w kolorach i krojach v2)
- „Jak pracuję”: na komputerze przyklejona lewa kolumna z dużym licznikiem kroków,
  linia postępu rośnie przy przewijaniu, kolejne kroki się podświetlają; na telefonie pionowa oś.
  Sekcja jest granatowa – jedna ciemna sekcja dla rytmu strony – i kończy się falistym brzegiem.
- Cennik: karty z wersji 1 – uniesiony, granatowy pakiet „Polecany”, pasek Opieki
  w delikatne paski. Z wersji 2 zostaje wiersz „Projekt indywidualny” pod pakietami.
- Animowana strzałka w przyciskach i efekt „magnetyczny” przycisków (komputer).

### Nowe interakcje
- Realizacje: zrzuty przewijają się ok. 2 razy szybciej (ok. 10 s, pauza na górze i dole);
  po najechaniu myszą przewijanie przyspiesza, a kółkiem myszy można przewijać zrzut w ramce.
- Przełącznik „Komputer / Telefon” przy każdej realizacji (płynna podmiana zrzutu).
- Markiza jako interakcja: przy najechaniu na realizację daszek lekko opada, a witryna się unosi;
  pod przyciskami głównymi na najechanie pojawia się mały falisty brzeg.
- Cennik: przełącznik „Jednorazowo / Z Opieką na 12 miesięcy” – koszt pierwszego roku
  (cena pakietu + 12 × 129 zł) liczony z danych w `site.ts`, liczby zmieniają się płynnie.
- Mini-kreator „Który pakiet dla mnie?” – 3 pytania, wynik z przyciskiem „Wybieram”,
  który wypełnia pole „Pakiet” w formularzu.
- Pasek zaufania w pierwszym ekranie: „Jasne ceny od 999 zł”; liczby raz się „doliczają”.
- „Sprawdź swoją obecną stronę”: po zaznaczeniu 2+ punktów pojawia się zachęta do mini-audytu.
- Przy wyłączonych animacjach (prefers-reduced-motion) wszystko działa, tylko bez ruchu.

### „Ręczna robota” i zróżnicowane układy
- Odręczny podpis „Wiktor” (rysuje się raz) w sekcji O mnie.
- 3 odręczne dopiski projektanta przy realizacjach na stronie głównej.
- „Co dostajesz”: zamiast siatki kart – numerowana lista w dwóch kolumnach obok przyklejonego nagłówka.
- „Możliwość rozbudowy”: tekst z ilustracją obok listy połączonej przerywaną linią, węższa sekcja.

### Bez zmian
- Domena, CNAME, klucz Web3Forms, adresy podstron, kwoty i zakres pakietów, treści tekstów.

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
