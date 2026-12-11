// ============================================================================
//  REALIZACJE
//  Kolejność w tablicy = kolejność na stronie.
//  typ: 'koncepcja' → etykieta „Projekt koncepcyjny”
//       'klient'    → etykieta „Realizacja dla klienta” (prawdziwy projekt).
//  Realizacje dla klientów same pokazują się na początku listy.
//  Zrzuty ekranu: public/zdjecia/realizacje/{klucz}-desktop.webp, -mobile.webp,
//  -full.webp, -mobile-full.webp (szczegóły w ZDJECIA.md). Brak pliku = zaślepka.
//  Nowa realizacja klienta: skopiuj jeden obiekt, zmień dane i wgraj zrzuty.
// ============================================================================

export type Realizacja = {
  slug: string;
  klucz: string; // przedrostek nazw plików ze zrzutami
  typ: 'koncepcja' | 'klient';
  nazwa: string;
  branza: string;
  rodzajStrony: string;
  adres: string;
  adresEtykieta: string;
  wyrozniki: [string, string, string];
  // kolory tła karty (dopasowane do projektu, żeby zrzut „świecił”)
  tlo: string;
  poswiata: string;
  ciemny: boolean;
  pakiet: 'start' | 'sprzedaz' | 'firma'; // pakiet, który odpowiada takiej stronie
  opisKrotki: string;
  cel: string;
  wyzwanie: string;
  rozwiazanie: string[];
  funkcje: { tytul: string; opis: string }[];
  // odręczny dopisek projektanta przy witrynie na stronie głównej (opcjonalny, flaga sections.notatki)
  // gdzie: 'ekran' – strzałka do zrzutu, 'telefon' – strzałka do małego telefonu
  notatka?: { tekst: string; gdzie: 'ekran' | 'telefon' };
};

const lista: Realizacja[] = [
  {
    slug: 'orbyta',
    klucz: 'orbyta',
    typ: 'koncepcja',
    nazwa: 'Orbyta',
    branza: 'E-commerce · elektronika',
    rodzajStrony: 'Landing sprzedażowy produktu',
    adres: 'https://wiktortusznio.github.io/orbytapage/',
    adresEtykieta: 'orbyta – landing produktu',
    wyrozniki: [
      'Cała strona sprzedaje jeden produkt',
      'Ciemny, futurystyczny styl i mocne teksty',
      'Zaufanie bez fałszywych liczników i opinii',
    ],
    tlo: '#0E0E13',
    poswiata: '#C8F23A',
    ciemny: true,
    pakiet: 'sprzedaz',
    notatka: { tekst: 'cena widoczna od pierwszego ekranu', gdzie: 'ekran' },
    opisKrotki: 'Strona sprzedażowa lampy podświetlającej biurko. Jeden produkt, jedna decyzja: kup teraz.',
    cel: 'Marka sprzedająca jeden produkt – lampę LED za monitor – potrzebuje strony, która sama prowadzi klienta od pierwszego wrażenia do zakupu. Bez sklepu z dziesiątkami kategorii, bez rozpraszaczy.',
    wyzwanie: 'Produkt jest nowy i nikt go nie zna. Klient trafia z reklamy, ma kilka sekund uwagi i jedno pytanie w głowie: „czym to się różni od zwykłej taśmy LED za 50 zł?”. Strona musi na to odpowiedzieć, zanim klient zamknie kartę – i to uczciwie, bez wymyślonych liczników i opinii.',
    rozwiazanie: [
      'Nagłówek oparty na problemie klienta („Monitor świeci. Pokój nie.”) zamiast na nazwie produktu.',
      'Porównanie ze zwykłą taśmą LED i konkretne parametry zamiast przymiotników.',
      'Cena widoczna od pierwszego ekranu, a przycisk zakupu stale pod ręką – także na telefonie.',
      'Zaufanie budowane uczciwie: gwarancje i warunki zwrotu na wierzchu, miejsce na prawdziwe opinie.',
    ],
    funkcje: [
      { tytul: 'Zestawy i ceny', opis: 'Wybór między jedną a dwiema sztukami z wyraźną korzyścią przy zestawie.' },
      { tytul: 'Okno zakupu', opis: 'Gotowe miejsce na płatność – Shopify, Stripe albo Przelewy24.' },
      { tytul: 'Pasek „Kup teraz”', opis: 'Przycisk zakupu, który jest zawsze pod kciukiem na telefonie.' },
      { tytul: 'Porównanie i specyfikacja', opis: 'Odpowiedzi na pytania techniczne, zanim klient zacznie ich szukać gdzie indziej.' },
      { tytul: 'Gwarancje i FAQ', opis: 'Warunki zwrotu i najczęstsze wątpliwości w jednym miejscu.' },
      { tytul: 'Newsletter z rabatem', opis: 'Zbieranie adresów e-mail osób, które jeszcze się wahają.' },
    ],
  },
  {
    slug: 'hairly',
    klucz: 'hairly',
    typ: 'koncepcja',
    nazwa: 'Hairly',
    branza: 'Beauty · salon fryzjerski',
    rodzajStrony: 'Strona salonu z rezerwacją wizyt',
    adres: 'https://wiktortusznio.github.io/hairlypage/',
    adresEtykieta: 'hairly – salon fryzjerski',
    wyrozniki: [
      'Rezerwacja wizyty w kilka kliknięć',
      'Cennik czytelny na telefonie',
      'Metamorfozy przed i po',
    ],
    tlo: '#EFE8DE',
    poswiata: '#2F4A3E',
    ciemny: false,
    pakiet: 'firma',
    notatka: { tekst: 'rezerwacja zawsze pod kciukiem', gdzie: 'telefon' },
    opisKrotki: 'Kameralny salon damsko-męski. Strona, która zamienia oglądanie w rezerwację wizyty.',
    cel: 'Salon fryzjerski potrzebuje strony, na której klientka w kilka sekund sprawdzi ceny, zobaczy efekty pracy i zarezerwuje wizytę – najczęściej z telefonu, w przerwie w pracy.',
    wyzwanie: 'Cenniki salonów to zwykle długie tabele, nieczytelne na telefonie. Do tego klientki boją się, że „na miejscu wyjdzie drożej”. Strona musi być ciepła i elegancka, ale przede wszystkim przejrzysta.',
    rozwiazanie: [
      'Cennik podzielony na zakładki (damskie, męskie, koloryzacja…) – wygodny na małym ekranie.',
      'Uczciwe ceny „od” z wyjaśnieniem, od czego zależy końcowa kwota.',
      'Metamorfozy przed i po, które pokazują efekt lepiej niż opis.',
      'Przycisk rezerwacji zawsze widoczny na dole ekranu telefonu.',
    ],
    funkcje: [
      { tytul: 'Rezerwacja wizyt', opis: 'Formularz rezerwacji z wyborem usługi i terminu.' },
      { tytul: 'Cennik w zakładkach', opis: 'Szybkie przełączanie kategorii usług bez przewijania długiej listy.' },
      { tytul: 'Metamorfozy przed / po', opis: 'Porównanie efektów, które przekonuje do zapisu.' },
      { tytul: 'Zespół', opis: 'Krótko o każdej osobie i jej specjalizacji – klientka wie, do kogo się zapisać.' },
      { tytul: 'Przed wizytą', opis: 'Odpowiedzi na pytania, które zwykle padają przez telefon.' },
      { tytul: 'Dojazd i godziny', opis: 'Adres, godziny otwarcia i kontakt w jednym miejscu.' },
    ],
  },
  {
    slug: 'pion',
    klucz: 'pion',
    typ: 'koncepcja',
    nazwa: 'PION Budownictwo i Remonty',
    branza: 'Usługi lokalne · remonty',
    rodzajStrony: 'Strona firmy z kalkulatorem wyceny',
    adres: 'https://wiktortusznio.github.io/pionpage/',
    adresEtykieta: 'pion – remonty i budownictwo',
    wyrozniki: [
      'Kalkulator orientacyjnej wyceny',
      'Realizacje przed i po',
      'Formularz zapytań o wycenę',
    ],
    tlo: '#1E1F22',
    poswiata: '#FFC400',
    ciemny: true,
    pakiet: 'firma',
    notatka: { tekst: 'kalkulator wyceny – koszt od razu', gdzie: 'ekran' },
    opisKrotki: 'Firma remontowa, która zamiast „zadzwoń po wycenę” pokazuje orientacyjne koszty od razu.',
    cel: 'Firma remontowa chce dostawać mniej przypadkowych telefonów, a więcej konkretnych zapytań od osób, które znają już orientacyjny koszt i są gotowe rozmawiać.',
    wyzwanie: 'Klienci boją się remontów: ukrytych kosztów, przesuwanych terminów, ekipy, która znika. Strona firmy budowlanej musi rozwiać te obawy konkretami, a nie hasłami w stylu „profesjonalizm i jakość”.',
    rozwiazanie: [
      'Kalkulator, który w kilka sekund pokazuje orientacyjny koszt remontu.',
      'Sekcja „Czego boisz się przy remoncie?” z odpowiedzią na każdą obawę.',
      'Realizacje przed i po w tym samym kadrze.',
      'Wyrazisty, mocny styl, który od razu odróżnia firmę od konkurencji.',
    ],
    funkcje: [
      { tytul: 'Kalkulator wyceny', opis: 'Orientacyjny koszt w zależności od rodzaju prac i metrażu.' },
      { tytul: 'Usługi z cenami „od”', opis: 'Klient od razu wie, czy firma mieści się w jego budżecie.' },
      { tytul: 'Realizacje przed / po', opis: 'Zdjęcia efektów pokazane w tym samym ujęciu.' },
      { tytul: 'Formularz wyceny', opis: 'Zapytanie z opisem prac, które od razu nadaje się do wyceny.' },
      { tytul: 'Proces krok po kroku', opis: 'Od telefonu do odbioru – bez niespodzianek.' },
      { tytul: 'Obszar działania', opis: 'Jasno pokazany zasięg usług – mniej telefonów spoza terenu.' },
    ],
  },
];

// Realizacje dla klientów zawsze na początku, potem projekty koncepcyjne.
export const realizacje: Realizacja[] = [...lista.filter((r) => r.typ === 'klient'), ...lista.filter((r) => r.typ !== 'klient')];

export const etykietaTypu = (r: Realizacja) => (r.typ === 'klient' ? 'Realizacja dla klienta' : 'Projekt koncepcyjny');
