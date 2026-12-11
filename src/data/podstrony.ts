// ============================================================================
//  PODSTRONY OFERTY (wersja 2): /landing-page/, /strona-firmowa/, /strona-dla-sklepu/
//  Każdą podstronę włączasz i wyłączasz przełącznikiem w src/data/site.ts → sections.
//  Ceny biorą się z pakietów w site.ts – tu ich nie wpisuj.
// ============================================================================

export type Podstrona = {
  slug: string;
  flaga: 'landingPage' | 'stronaFirmowa' | 'stronaDlaSklepu';
  ilustracja: 'przegladarka' | 'witryna' | 'telefon';
  okruszek: string;
  tytulSeo: string;
  opisSeo: string;
  nadtytul: string;
  h1: string;
  lead: string;
  dlaKogo: { naglowek: string; punkty: string[] };
  coZawiera: { naglowek: string; elementy: { tytul: string; opis: string }[] };
  pakiety: ('start' | 'sprzedaz' | 'firma')[];
  notkaCenowa?: string;
  przyklady: string[]; // slugi realizacji
  faq: { pytanie: string; odpowiedz: string }[];
  pakietFormularza: 'start' | 'sprzedaz' | 'firma';
  usluga: string; // nazwa usługi w danych dla Google
};

export const podstrony: Podstrona[] = [
  {
    slug: 'landing-page',
    flaga: 'landingPage',
    ilustracja: 'przegladarka',
    okruszek: 'Landing page',
    tytulSeo: 'Landing page i strona sprzedażowa – 1 999 zł | Witrynownia',
    opisSeo: 'Landing page i strona sprzedażowa z tekstami w cenie. Jeden cel, podpięta płatność, gotowe w 7–14 dni. Pakiet SPRZEDAŻ – 1 999 zł. Kraków i cała Polska.',
    nadtytul: 'Oferta · Landing page',
    h1: 'Landing page i strona sprzedażowa',
    lead: 'Jedna strona, jeden cel: sprzedać produkt albo usługę lub zebrać zapytania. Teksty sprzedażowe w cenie, strona gotowa w 7–14 dni.',
    dlaKogo: {
      naglowek: 'Dla kogo',
      punkty: [
        'Sprzedajesz jeden produkt lub jedną usługę i chcesz dla nich osobnej strony.',
        'Uruchamiasz reklamy w Google lub na Facebooku i potrzebujesz strony, która zamienia kliknięcia w zapytania.',
        'Masz kurs, e-book albo inny produkt cyfrowy.',
        'Twoja obecna strona ma odwiedzających, ale mało zapytań.',
      ],
    },
    coZawiera: {
      naglowek: 'Co zawiera',
      elementy: [
        { tytul: 'Teksty sprzedażowe', opis: 'Piszę je na podstawie rozmowy: problem klienta, korzyści, odpowiedzi na wątpliwości.' },
        { tytul: 'Jeden jasny cel', opis: 'Cała strona prowadzi do jednej decyzji: kup, zadzwoń albo zostaw kontakt.' },
        { tytul: 'Sekcje budujące zaufanie', opis: 'Gwarancje, warunki, odpowiedzi na pytania i miejsce na prawdziwe opinie.' },
        { tytul: 'Płatność lub sklep', opis: 'Podpięcie płatności, np. Shopify, Stripe albo Przelewy24.' },
        { tytul: 'Najpierw telefon', opis: 'Przycisk zakupu lub kontaktu zawsze pod kciukiem.' },
        { tytul: 'Analityka', opis: 'Widzisz, ile osób odwiedza stronę i ile z nich kupuje lub pisze.' },
      ],
    },
    pakiety: ['sprzedaz'],
    notkaCenowa: 'Potrzebujesz prostszego landingu, bez płatności i rozbudowanych tekstów sprzedażowych? Pakiet START kosztuje 999 zł.',
    przyklady: ['orbyta'],
    faq: [
      {
        pytanie: 'Czym różni się landing page od strony firmowej?',
        odpowiedz: 'Landing page to jedna strona z jednym celem – najczęściej sprzedażą produktu albo zebraniem zapytań z kampanii reklamowej. Strona firmowa ma kilka podstron i przedstawia całą ofertę. Landing sprawdza się, gdy kierujesz na niego ruch z reklam albo sprzedajesz jedną rzecz.',
      },
      {
        pytanie: 'Czy mogę kierować na landing ruch z reklam?',
        odpowiedz: 'Tak, właśnie do tego służy. Język strony dopasowuję do reklamy, a analityka pokazuje, ile osób z kampanii zostawia kontakt lub kupuje.',
      },
      {
        pytanie: 'Czy na landingu da się sprzedawać online?',
        odpowiedz: 'Tak. W pakiecie SPRZEDAŻ podpinam płatność lub sklep, np. Shopify, Stripe albo Przelewy24.',
      },
      {
        pytanie: 'Ile trwa przygotowanie landing page?',
        odpowiedz: 'Standardowo 7–14 dni od otrzymania kompletu materiałów. Na początku dostajesz krótką listę tego, czego potrzebuję.',
      },
    ],
    pakietFormularza: 'sprzedaz',
    usluga: 'Landing page i strona sprzedażowa',
  },
  {
    slug: 'strona-firmowa',
    flaga: 'stronaFirmowa',
    ilustracja: 'witryna',
    okruszek: 'Strona dla małej firmy',
    tytulSeo: 'Strona internetowa dla małej firmy – od 999 zł | Witrynownia',
    opisSeo: 'Strona internetowa dla małej firmy i usług lokalnych: oferta, ceny, galeria, rezerwacje lub kalkulator wyceny, SEO lokalne. Pakiety START i FIRMA, gotowe w 7–14 dni.',
    nadtytul: 'Oferta · Strona firmowa',
    h1: 'Strona internetowa dla małej firmy',
    lead: 'Strona, na której klient w kilka sekund sprawdzi, co robisz, ile to kosztuje i jak się z Tobą skontaktować. Dla usług lokalnych i firm z ofertą.',
    dlaKogo: {
      naglowek: 'Dla kogo',
      punkty: [
        'Prowadzisz usługi lokalne: salon, gabinet, warsztat, firmę remontową.',
        'Twoją ofertę trzeba przedstawić na kilku podstronach.',
        'Klienci szukają Cię w Google i w Mapach.',
        'Potrzebujesz rezerwacji wizyt albo kalkulatora wyceny.',
      ],
    },
    coZawiera: {
      naglowek: 'Co zawiera',
      elementy: [
        { tytul: 'Oferta i ceny', opis: 'Czytelnie, także na telefonie – klient od razu wie, czy jesteś dla niego.' },
        { tytul: 'Do 5 podstron', opis: 'W pakiecie FIRMA: osobne miejsce na usługi, realizacje, kontakt.' },
        { tytul: 'Realizacje lub galeria', opis: 'Efekty Twojej pracy, które przekonują lepiej niż opis.' },
        { tytul: 'Rezerwacje albo kalkulator', opis: 'Klient umawia wizytę lub sprawdza orientacyjny koszt bez dzwonienia.' },
        { tytul: 'SEO lokalne', opis: 'Strona przygotowana pod wyszukiwania typu „usługa + miasto”.' },
        { tytul: 'Profil Firmy w Google', opis: 'Zakładam albo porządkuję wizytówkę, która pokazuje się w Mapach.' },
      ],
    },
    pakiety: ['start', 'firma'],
    przyklady: ['hairly', 'pion'],
    faq: [
      {
        pytanie: 'START czy FIRMA – który pakiet wybrać?',
        odpowiedz: 'START to jedna strona z najważniejszymi informacjami – wystarczy, gdy masz jedną usługę albo dopiero zaczynasz. FIRMA to do 5 podstron, galeria realizacji, rezerwacje albo kalkulator wyceny i SEO lokalne – dla firm z szerszą ofertą.',
      },
      {
        pytanie: 'Od czego zależy cena pakietu FIRMA?',
        odpowiedz: 'Pakiet FIRMA kosztuje od 2 499 zł. Ostateczna kwota zależy od zakresu strony i zostaje ustalona przed rozpoczęciem prac.',
      },
      {
        pytanie: 'Czy pomożesz z Profilem Firmy w Google?',
        odpowiedz: 'Tak. W pakiecie FIRMA zakładam albo porządkuję Profil Firmy w Google, czyli wizytówkę, która pokazuje się w wynikach wyszukiwania i w Mapach.',
      },
      {
        pytanie: 'Czy mogę samodzielnie edytować stronę?',
        odpowiedz: 'Strony nie mają panelu do samodzielnej edycji – dzięki temu są szybsze i bezpieczniejsze. Zmiany wprowadzam ja: wystarczy, że przekażesz, co chcesz zaktualizować. W abonamencie Opieka drobne zmiany do ok. 1 godziny miesięcznie są w cenie.',
      },
    ],
    pakietFormularza: 'firma',
    usluga: 'Strona internetowa dla małej firmy',
  },
  {
    slug: 'strona-dla-sklepu',
    flaga: 'stronaDlaSklepu',
    ilustracja: 'telefon',
    okruszek: 'Strona dla sklepu i marki',
    tytulSeo: 'Strona dla sklepu internetowego i marki – landing produktu | Witrynownia',
    opisSeo: 'Landing produktu i strona marki z płatnością przez Shopify, Stripe lub Przelewy24. Teksty sprzedażowe w cenie, gotowe w 7–14 dni. Pakiet SPRZEDAŻ – 1 999 zł.',
    nadtytul: 'Oferta · Sklep i marka',
    h1: 'Strona dla sklepu internetowego i marki',
    lead: 'Landing produktu albo strona marki, która prowadzi klienta prosto do zakupu. Z płatnością przez Shopify, Stripe lub Przelewy24.',
    dlaKogo: {
      naglowek: 'Dla kogo',
      punkty: [
        'Sprzedajesz własny produkt: kosmetyki, odzież, akcesoria, elektronikę.',
        'Masz sklep, ale chcesz osobnej strony dla jednego produktu lub kolekcji.',
        'Startujesz z marką i chcesz sprzedawać bez budowania dużego sklepu.',
        'Sprzedajesz produkty cyfrowe: kursy, e-booki, szablony.',
      ],
    },
    coZawiera: {
      naglowek: 'Co zawiera',
      elementy: [
        { tytul: 'Landing produktu', opis: 'Produkt, korzyści, cena i przycisk zakupu – w kolejności, w jakiej klient podejmuje decyzję.' },
        { tytul: 'Podpięta płatność', opis: 'Shopify, Stripe albo Przelewy24 – klient płaci bez wychodzenia ze ścieżki zakupu.' },
        { tytul: 'Teksty sprzedażowe', opis: 'Konkretne, w języku Twoich klientów, bez pustych haseł.' },
        { tytul: 'Zakup pod kciukiem', opis: 'Przycisk „Kup” zawsze widoczny na telefonie.' },
        { tytul: 'Zaufanie', opis: 'Warunki zwrotu, wysyłka i odpowiedzi na pytania widoczne przed zakupem.' },
        { tytul: 'Analityka', opis: 'Widzisz, ile osób odwiedza stronę i ile z nich kupuje.' },
      ],
    },
    pakiety: ['sprzedaz'],
    notkaCenowa: 'Większy sklep z wieloma produktami to projekt indywidualny – wycena po rozmowie.',
    przyklady: ['orbyta'],
    faq: [
      {
        pytanie: 'Jakie płatności można podpiąć?',
        odpowiedz: 'Najczęściej Stripe, Przelewy24 albo sklep Shopify. Wybór zależy od tego, co sprzedajesz i jak chcesz obsługiwać zamówienia – doradzę przy pierwszej rozmowie.',
      },
      {
        pytanie: 'Czy robisz też większe sklepy?',
        odpowiedz: 'Podstawą są strony, które sprzedają: landing produktu i strona marki z podpiętą płatnością. Większy sklep z wieloma produktami to projekt indywidualny – wycena po rozmowie.',
      },
      {
        pytanie: 'Czy pomożesz ze zdjęciami produktów?',
        odpowiedz: 'Najlepiej sprawdzają się własne zdjęcia, bo pokazują prawdziwy produkt. Jeśli ich nie masz, doradzę, jak je przygotować, albo pomogę dobrać odpowiednie zdjęcia i grafiki.',
      },
      {
        pytanie: 'Ile kosztuje strona dla sklepu?',
        odpowiedz: 'Landing produktu z podpiętą płatnością to pakiet SPRZEDAŻ – 1 999 zł. Do tego opcjonalnie abonament Opieka (129 zł miesięcznie), który obejmuje hosting i drobne zmiany.',
      },
    ],
    pakietFormularza: 'sprzedaz',
    usluga: 'Strona dla sklepu internetowego i marki',
  },
];
