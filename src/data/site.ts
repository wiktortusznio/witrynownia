// ============================================================================
//  WSZYSTKIE DANE STRONY W JEDNYM MIEJSCU
//  Zmieniasz tekst, cenę albo telefon? Rób to tutaj – komponenty biorą dane stąd.
//  Znaczniki [DO UZUPEŁNIENIA] i [DO POTWIERDZENIA] są na stronie wyróżnione
//  na żółto – po wpisaniu prawdziwej informacji po prostu je usuń.
// ============================================================================

export const site = {
  marka: 'Witrynownia',
  opisKrotki: 'Landing page, strony sprzedażowe i strony dla sklepów internetowych. Dla małych firm i marek sprzedających online.',
  domena: 'witrynownia.com',

  osoba: 'Wiktor Tusznio',
  rola: 'Projektuję i tworzę strony internetowe',
  miasto: 'Kraków',
  obszar: 'Zdalnie w całej Polsce',
  obszarKrotki: 'zdalnie w całej Polsce',

  telefon: '795 765 661',
  telefonLink: 'tel:+48795765661',
  email: 'kontakt@witrynownia.com',

  // false = strona ukryta przed Google (noindex). Zmień na true po podpięciu
  // domeny witrynownia.com (instrukcja w README.md).
  indexable: true,

  // Opinie klientów: od wersji 2 sekcję włącza przełącznik `sections.opinie` niżej.
  pokazOpinie: false,

  // Link do Profilu Firmy w Google (wizytówka w Mapach). Pokazuje się przy opiniach.
  profilGoogle: '[DO UZUPEŁNIENIA: link do Profilu Firmy w Google]',

  // Klucz Web3Forms (https://web3forms.com – darmowy). Pusty = tryb demo:
  // formularz niczego nie wysyła, tylko pokazuje komunikat z numerem telefonu.
  web3formsKey: '1d6dada2-ae9b-4973-aa9e-3c26db254135',

  odpowiedz: 'Oddzwonię w ciągu 12 h w dni robocze',
  vatInfo: 'Ceny końcowe – nie doliczam VAT.',
  rachunek: 'Wystawiam rachunek.',
};

// ============================================================================
//  PRZEŁĄCZNIKI SEKCJI I PODSTRON (wersja 2)
//  true = widoczne na stronie, false = ukryte. Zmieniasz jedno słowo i gotowe –
//  nic nie trzeba usuwać. Szczegóły w README.md („Jak cofnąć aktualizację”).
// ============================================================================
export const sections = {
  // Strona główna
  szybkaWycena: true, // krótki formularz w pierwszym ekranie
  audyt: true, // „Sprawdź swoją obecną stronę” + darmowy mini-audyt
  porownanie: true, // tabela „Standard Witrynowni”
  indywidualny: true, // wiersz „Projekt indywidualny” pod cennikiem
  platnosci: false, // zasady płatności pod cennikiem – włącz po uzupełnieniu tekstu niżej
  rozbudowa: true, // „Możliwość rozbudowy”: blog, wersje językowe, sklep
  opinie: false, // włącz, gdy będziesz mieć prawdziwe opinie (wpisz je do `opinie`)
  problemy: false, // stara sekcja „Znasz to?” z wersji 1
  pasekBranz: false, // stary przewijany pasek branż z wersji 1

  // Wersja 2.1 – interakcje i „ręczna robota”
  kreator: true, // mini-kreator „Który pakiet dla mnie?” (3 pytania)
  cenaZOpieka: true, // przełącznik w cenniku „Jednorazowo / Z Opieką na 12 miesięcy”
  widokTelefonu: true, // przełącznik „Komputer / Telefon” przy realizacjach
  notatki: true, // odręczne dopiski projektanta przy realizacjach
  podpis: true, // odręczny podpis „Wiktor” w sekcji O mnie

  // Podstrony
  landingPage: true, // /landing-page/
  stronaFirmowa: true, // /strona-firmowa/
  stronaDlaSklepu: true, // /strona-dla-sklepu/
  poradnik: false, // /poradnik/ – lista artykułów; włącz, gdy zatwierdzisz pierwszy artykuł
};

// --- SEO strony głównej -----------------------------------------------------
export const seo = {
  tytul: 'Landing page i strony sprzedażowe dla małych firm | Witrynownia',
  opis: 'Landing page, strony sprzedażowe i strony dla sklepów internetowych. Teksty sprzedażowe w cenie, gotowe w 7–14 dni, jasne ceny od 999 zł. Kraków i cała Polska.',
};

// --- Nawigacja ---------------------------------------------------------------
export const nawigacja = [
  { etykieta: 'Realizacje', href: '/#realizacje' },
  { etykieta: 'Oferta', href: '/#oferta' },
  { etykieta: 'Jak pracuję', href: '/#jak-pracuje' },
  { etykieta: 'O mnie', href: '/#o-mnie' },
  { etykieta: 'FAQ', href: '/#faq' },
];
// Rozwijane menu „Oferta” (podstrony). `flaga` = przełącznik z `sections`.
export const nawigacjaOferta = [
  { etykieta: 'Landing page i strona sprzedażowa', href: '/landing-page/', flaga: 'landingPage' },
  { etykieta: 'Strona dla małej firmy', href: '/strona-firmowa/', flaga: 'stronaFirmowa' },
  { etykieta: 'Strona dla sklepu i marki', href: '/strona-dla-sklepu/', flaga: 'stronaDlaSklepu' },
] as const;
export const ctaGlowne = { etykieta: 'Bezpłatna konsultacja', href: '/#kontakt' };

// --- Hero --------------------------------------------------------------------
export const hero = {
  nadtytul: 'Strony sprzedażowe · Kraków i cała Polska',
  // Słowo w {nawiasach klamrowych} jest wyróżnione kolorem.
  naglowek: 'Strony, które {sprzedają}. Nie tylko ładnie wyglądają.',
  podtytul:
    'Projektuję landing page, strony sprzedażowe i strony dla sklepów internetowych, marek sprzedających produkty oraz małych firm i usług. Gotowe w 7–14 dni, jasne ceny od 999 zł.',
  przyciskDrugi: { etykieta: 'Zobacz realizacje', href: '/#realizacje' },
  zaufanie: ['Jasne ceny', 'Strona gotowa w 7–14 dni', 'Teksty sprzedażowe w cenie', 'Bez ukrytych kosztów'],
};

// --- Szybka wycena (formularz w pierwszym ekranie) --------------------------
export const szybkaWycena = {
  naglowek: 'Szybka wycena',
  wstep: 'Trzy pola. Oddzwonię albo odpiszę z propozycją i ceną.',
  temat: 'Szybka wycena – Witrynownia',
};

// --- Sprawdź swoją obecną stronę (audyt) -------------------------------------
export const audyt = {
  naglowek: 'Sprawdź swoją obecną stronę',
  wstep: 'Sześć rzeczy, które możesz sprawdzić sam w kilka minut. Każde „tak” to miejsce, w którym strona może tracić klientów.',
  punkty: [
    { tytul: 'Strona ładuje się wolno', jak: 'Otwórz ją na telefonie na internecie komórkowym. Jeśli długo patrzysz na pusty ekran, klient też.' },
    { tytul: 'Na telefonie trudno z niej korzystać', jak: 'Czy tekst da się przeczytać bez powiększania, a przyciski trafić kciukiem?' },
    { tytul: 'Nie widać, jak się skontaktować', jak: 'Czy na pierwszym ekranie jest numer telefonu, przycisk „Napisz” albo „Kup”?' },
    { tytul: 'W treści panuje chaos', jak: 'Czy po kilku sekundach wiadomo, co oferujesz, komu i za ile?' },
    { tytul: 'Wygląd jest przestarzały', jak: 'Stare daty, nieaktualne ceny i zdjęcia sprzed lat sugerują, że firma przestała dbać o szczegóły.' },
    { tytul: 'Strony nie ma w Google', jak: 'Wpisz w Google swoją usługę i miasto. Czy Twoja strona w ogóle się pojawia?' },
  ],
  oferta: {
    naglowek: 'Darmowy mini-audyt',
    tekst: 'Wyślij link do swojej strony albo profilu, odeślę 5 konkretnych rzeczy do poprawy.',
    temat: 'Mini-audyt',
  },
};

// --- Standard Witrynowni (porównanie) ----------------------------------------
export const porownanie = {
  naglowek: 'Standard Witrynowni',
  wstep: 'To, co u mnie jest w cenie, nie wszędzie jest oczywiste. Przy wyborze wykonawcy warto zapytać o każdy z tych punktów.',
  kolumny: ['U mnie w standardzie', 'Na co uważać, wybierając wykonawcę'],
  wiersze: [
    ['Teksty sprzedażowe w cenie', 'Teksty po stronie klienta'],
    ['Działający formularz podpięty do maila', 'Formularz, który nic nie wysyła'],
    ['Strona zgłoszona do indeksowania w Google', 'Strona zablokowana przed Google'],
    ['Zdjęcia z legalnych źródeł', 'Zdjęcia „z Google”'],
    ['Jawna cena przed startem', 'Cena znana dopiero po rozmowie'],
    ['Bezpośredni kontakt z osobą, która robi stronę', 'Kontakt przez pośredników'],
    ['Strona i domena należą do klienta', 'Strona „zamknięta” u wykonawcy'],
  ],
  wlasnosc: 'Strona i domena są Twoje. Jeśli zrezygnujesz z Opieki, przekażę Ci pliki i dostępy.',
};

// --- Możliwość rozbudowy -----------------------------------------------------
export const rozbudowa = {
  naglowek: 'Możliwość rozbudowy',
  wstep: 'Zaczynasz od tego, czego potrzebujesz dziś. Stronę można później rozbudować bez budowania jej od nowa.',
  karty: [
    { ikona: 'blog', tytul: 'Blog lub poradnik', opis: 'Artykuły, które odpowiadają na pytania klientów i pomagają być widocznym w Google.' },
    { ikona: 'jezyki', tytul: 'Wersje językowe', opis: 'Ta sama strona po angielsku, niemiecku lub w innym języku – dla klientów z zagranicy.' },
    { ikona: 'koszyk', tytul: 'Sklep internetowy', opis: 'Od jednego produktu z płatnością online do pełnego sklepu, np. na Shopify.' },
  ],
};

// --- Pasek zastosowań (marquee) ---------------------------------------------
export const zastosowania = [
  'landing produktu', 'sklep internetowy', 'strona kursu lub e-booka', 'marka odzieżowa',
  'kosmetyki', 'salon beauty', 'gastronomia', 'usługi lokalne',
];

// --- Problem → rozwiązanie ---------------------------------------------------
export const problemy = {
  naglowek: 'Znasz to?',
  wstep: 'Większość stron nie ma problemu z wyglądem. Ma problem z tym, że nie prowadzi klienta do decyzji.',
  karty: [
    {
      problem: 'Ruch jest, sprzedaży brak',
      odpowiedz: 'Układam stronę wokół jednej decyzji: kupić, zadzwonić albo zapytać. Jasna oferta, cena i odpowiedzi na wątpliwości, zanim klient zdąży je mieć.',
    },
    {
      problem: 'Reklamy kierują na stronę, która nie przekonuje',
      odpowiedz: 'Płacisz za kliknięcie, a klient wychodzi po kilku sekundach. Robię landing pod konkretną kampanię: ten sam język co w reklamie, jeden cel i mocne pierwsze zdanie.',
    },
    {
      problem: 'Strona nie działa dobrze na telefonie, a tam kupuje większość klientów',
      odpowiedz: 'Projektuję najpierw na telefon: duże przyciski, szybkie ładowanie, numer telefonu i „kup teraz” zawsze pod kciukiem.',
    },
  ],
};

// --- Co dostajesz (ikony: zobacz src/components/Ikona.astro) ----------------
export const coDostajesz = {
  naglowek: 'Co dostajesz w każdym projekcie',
  wstep: 'Nie sprzedaję samego wyglądu. Dostajesz stronę, która ma konkretne zadanie i narzędzia, żeby je wykonać.',
  elementy: [
    { ikona: 'projekt', tytul: 'Projekt pod Twoją branżę', opis: 'Bez gotowych szablonów. Wygląd dopasowany do tego, co sprzedajesz i komu.' },
    { ikona: 'teksty', tytul: 'Teksty sprzedażowe', opis: 'Piszę je na podstawie rozmowy z Tobą. Konkretne, w języku Twoich klientów.' },
    { ikona: 'telefon', tytul: 'Dobrze działa na telefonie', opis: 'Projektuję najpierw na telefon, bo tam klienci przeglądają i kupują.' },
    { ikona: 'szybkosc', tytul: 'Szybkie ładowanie', opis: 'Lekka strona otwiera się od razu. Klient nie czeka i nie ucieka.' },
    { ikona: 'google', tytul: 'Widoczność w Google', opis: 'Podstawy SEO: tytuły, opisy, struktura i dane, które Google rozumie.' },
    { ikona: 'koszyk', tytul: 'Formularz, płatności lub sklep', opis: 'Zapytania trafiają prosto na Twój e-mail. Płatność przez Stripe, Przelewy24 lub Shopify.' },
    { ikona: 'wykres', tytul: 'Analityka', opis: 'Widzisz, ile osób odwiedza stronę i ile z nich pisze lub kupuje.' },
    { ikona: 'opieka', tytul: 'Opieka po publikacji', opis: 'Nie zostajesz sam. Hosting, kopie zapasowe i drobne zmiany w abonamencie.' },
  ],
};

// --- Cennik ------------------------------------------------------------------
export type Pakiet = {
  id: string;
  nazwa: string;
  cena: number;
  /** true = cena „od” (końcowa zależy od zakresu) */
  cenaOd?: boolean;
  dla: string;
  wstep?: string;
  cechy: string[];
  polecany?: boolean;
};

export const pakiety: Pakiet[] = [
  {
    id: 'start',
    nazwa: 'START',
    cena: 999,
    dla: 'Wizytówka albo prosty landing. Na start lub pod jedną usługę.',
    cechy: [
      'Strona jednostronicowa, do ok. 7 sekcji',
      'Teksty na podstawie rozmowy',
      'Wersja na telefon',
      'Formularz kontaktowy',
      'Podstawowe SEO',
      '2 rundy poprawek',
      'Gotowe do 10 dni roboczych od otrzymania materiałów',
    ],
  },
  {
    id: 'sprzedaz',
    nazwa: 'SPRZEDAŻ',
    cena: 1999,
    polecany: true,
    dla: 'Landing sprzedażowy produktu lub usługi. Gdy strona ma sprzedawać.',
    wstep: 'Wszystko z pakietu START, a do tego:',
    cechy: [
      'Teksty sprzedażowe',
      'Sekcje budujące zaufanie',
      'Podpięcie płatności lub sklepu (np. Shopify, Stripe, Przelewy24)',
      'Analityka',
    ],
  },
  {
    id: 'firma',
    nazwa: 'FIRMA',
    cena: 2499,
    cenaOd: true,
    dla: 'Strona firmy z kilkoma podstronami. Dla usług lokalnych i firm z ofertą.',
    wstep: 'Wszystko z pakietu START, a do tego:',
    cechy: [
      'Do 5 podstron',
      'Realizacje lub galeria',
      'Kalkulator wyceny albo rezerwacje',
      'SEO lokalne',
      'Założenie lub uporządkowanie Profilu Firmy w Google',
    ],
  },
];

export const opieka = {
  id: 'opieka',
  nazwa: 'OPIEKA',
  cena: 129,
  okres: 'miesiąc',
  opis: 'Abonament do każdego pakietu. Nie musisz znać się na technice.',
  cechy: ['Hosting', 'Utrzymanie domeny', 'Kopie zapasowe', 'Drobne zmiany do ok. 1 h w miesiącu', 'Pomoc i szybki kontakt'],
};

export const cennikDodatki = {
  indywidualny: {
    nazwa: 'Projekt indywidualny',
    opis: 'Większe strony, wiele podstron, wersje językowe.',
    cena: 'Wycena po rozmowie',
  },
  platnosci: '[DO UZUPEŁNIENIA: zasady płatności, np. 50% na start, 50% po akceptacji]',
};

export const cennik = {
  naglowek: 'Jasne ceny. Bez gwiazdek.',
  wstep: 'Wiesz z góry, ile zapłacisz i co dostaniesz. Ceny podaję jawnie, bo sam nie lubię pytać o nie mailem.',
  podpowiedz: 'Nie wiesz, który pakiet? Zadzwoń – w 15 minut ustalimy, czego naprawdę potrzebujesz.',
};

// --- Jak pracuję ------------------------------------------------------------
export const proces = {
  naglowek: 'Jak pracuję',
  wstep: 'Pięć prostych kroków. Na każdym wiesz, co się dzieje i co dalej.',
  kroki: [
    { tytul: 'Rozmowa (15 minut)', opis: 'Dzwonisz albo piszesz. Pytam o firmę, klientów i cel strony. Mówię wprost, który pakiet ma sens – albo że nie potrzebujesz żadnego.' },
    { tytul: 'Materiały i brief', opis: 'Dostajesz krótką listę pytań. Logo, zdjęcia, oferta – wysyłasz to, co masz. W tym, czego brakuje, pomogę.' },
    { tytul: 'Projekt', opis: 'Piszę teksty i projektuję stronę. Dostajesz link do wersji roboczej i oglądasz ją na swoim telefonie.' },
    { tytul: 'Poprawki', opis: 'Zbierasz uwagi w jednym miejscu, ja je wprowadzam. Bez zgadywania i bez niekończących się maili.' },
    { tytul: 'Publikacja i opieka', opis: 'Podpinam domenę, sprawdzam formularze i płatności, publikuję. Potem możesz zostać ze mną w abonamencie Opieka.' },
  ],
};

// --- O mnie ------------------------------------------------------------------
export const oMnie = {
  naglowek: 'Cześć, jestem Wiktor',
  akapity: [
    'Mieszkam w Krakowie i zajmuję się tym, co dzieje się z klientem od wejścia na stronę do zakupu: e-commerce, budowaniem stron, marketingiem i pisaniem tekstów.',
    'Prowadziłem własne projekty sprzedażowe online: sklepy, strony sprzedażowe i e-mail marketing. Sam sprzedawałem produkty fizyczne i cyfrowe, w tym własne e-booki.',
    'Dzięki temu wiem z praktyki, co sprzedaje, a co tylko ładnie wygląda. Z każdym klientem pracuję osobiście, bez pośredników.',
  ],
  cytat: 'Strona ma zarabiać, a nie tylko istnieć.',
  zdjecie: 'zdjecia/wiktor.webp',
  zdjecieAlt: 'Wiktor Tusznio, twórca stron internetowych z Krakowa',
};

// --- Opinie (ukryte, dopóki pokazOpinie = false) ----------------------------
// Wpisuj tylko prawdziwe opinie, za zgodą klienta.
export const opinie: { tresc: string; autor: string; firma?: string; zrodlo?: string }[] = [];

// --- FAQ ---------------------------------------------------------------------
export const faq = [
  {
    pytanie: 'Ile kosztuje strona i co obejmuje cena?',
    odpowiedz: 'Pakiety START (999 zł) i SPRZEDAŻ (1 999 zł) mają stałą cenę. Pakiet FIRMA kosztuje od 2 499 zł – ostateczna kwota zależy od zakresu strony i zostaje ustalona przed rozpoczęciem prac. Każdy pakiet obejmuje projekt graficzny, teksty, wersję dostosowaną do telefonów, formularz kontaktowy, podstawową optymalizację pod Google oraz publikację strony. Hosting, obsługę techniczną domeny i bieżące zmiany zapewnia abonament Opieka (129 zł miesięcznie). Opłata za samą domenę jest po stronie klienta. Szczegółowy zakres pakietów znajdziesz w cenniku.',
  },
  {
    pytanie: 'Ile trwa realizacja strony?',
    odpowiedz: 'Standardowy czas realizacji to 7–14 dni od otrzymania kompletu materiałów. Strona w pakiecie START jest gotowa w ciągu 10 dni roboczych. Na początku współpracy otrzymasz listę potrzebnych materiałów, co pozwala uniknąć opóźnień.',
  },
  {
    pytanie: 'Czy muszę dostarczyć gotowe teksty i zdjęcia?',
    odpowiedz: 'Nie. Teksty przygotowuję na podstawie rozmowy z Tobą – są częścią każdego pakietu. W przypadku zdjęć najlepiej sprawdzają się własne materiały, ponieważ pokazują rzeczywistą firmę i produkty. Jeśli ich nie masz, doradzę, jak przygotować zdjęcia dobrej jakości, lub pomogę dobrać odpowiednie zdjęcia i grafiki.',
  },
  {
    pytanie: 'Kto jest właścicielem strony i domeny?',
    odpowiedz: 'Ty. Po opłaceniu projektu strona należy do Twojej firmy. Domena jest rejestrowana na Ciebie i opłacana przez Ciebie, dzięki czemu przez cały czas zachowujesz nad nią pełną kontrolę.',
  },
  {
    pytanie: 'Na jakich zasadach mogę zrezygnować z abonamentu Opieka?',
    odpowiedz: 'Abonament jest rozliczany miesięcznie, z góry, i możesz go wypowiedzieć w dowolnym momencie. Rezygnacja obowiązuje od końca bieżącego, opłaconego okresu rozliczeniowego – do tego dnia strona pozostaje pod moją pełną opieką, a kolejne płatności nie są już naliczane. Przykład: jeśli okres rozliczeniowy rozpoczyna się 10. dnia miesiąca, a wypowiedzenie złożysz 20 lutego, opieka trwa do 10 marca. Strona i domena pozostają Twoją własnością.',
  },
  {
    pytanie: 'Czy mogę samodzielnie edytować stronę?',
    odpowiedz: 'Strony nie mają panelu do samodzielnej edycji – dzięki temu są szybsze i bezpieczniejsze. Wszystkie zmiany wprowadzam ja: wystarczy, że przekażesz, co chcesz zaktualizować (np. tekst, cenę lub zdjęcie). W ramach abonamentu Opieka drobne zmiany do ok. 1 godziny miesięcznie są wliczone w cenę.',
  },
  {
    pytanie: 'Czy współpracujesz tylko z firmami z Krakowa?',
    odpowiedz: 'Nie. Współpracuję z firmami z całej Polski – zdalnie, przez telefon, wideorozmowy i e-mail. Z klientami z Krakowa mogę również spotkać się osobiście.',
  },
  {
    pytanie: 'Czy podane ceny zawierają VAT?',
    odpowiedz: 'Tak, wszystkie ceny są cenami końcowymi. Prowadzę działalność nierejestrowaną i nie doliczam podatku VAT – kwota z cennika jest kwotą do zapłaty.',
  },
  {
    pytanie: 'Czy otrzymam rachunek?',
    odpowiedz: 'Tak. Za każdą usługę wystawiam rachunek.',
  },
  {
    pytanie: 'Czy podpisujemy umowę?',
    odpowiedz: '[DO UZUPEŁNIENIA]',
  },
  {
    pytanie: 'Co jeśli projekt mi się nie spodoba?',
    odpowiedz: 'Każdy pakiet obejmuje 2 rundy poprawek. Wersję roboczą oglądasz pod linkiem, także na swoim telefonie, zanim strona zostanie opublikowana. Wszystkie uwagi zbierasz w jednym miejscu, a ja je wprowadzam – w pierwszej rundzie zmieniamy to, co nie pasuje, w drugiej dopracowujemy szczegóły. Dzięki temu przed publikacją wiesz dokładnie, jak będzie wyglądać Twoja strona.',
  },
];

// --- Kontakt / formularz -----------------------------------------------------
export const kontakt = {
  naglowek: 'Porozmawiajmy o Twojej stronie',
  wstep: 'Napisz kilka słów o firmie albo po prostu zadzwoń. Pierwsza rozmowa jest bezpłatna i do niczego nie zobowiązuje.',
  branze: ['Sklep internetowy', 'Marka / produkt', 'Kurs, e-book, produkt cyfrowy', 'Beauty i zdrowie', 'Gastronomia', 'Usługi lokalne', 'Inna'],
  podziekowanie: {
    tytul: 'Dziękuję, wiadomość dotarła.',
    tekst: 'Oddzwonię w ciągu 12 h w dni robocze.',
  },
};

// --- Stopka ------------------------------------------------------------------
export const stopka = {
  opis: 'Landing page, strony sprzedażowe i strony dla sklepów internetowych. Projektuję i tworzę osobiście – z Krakowa, dla firm z całej Polski.',
};

// --- Polityka prywatności ----------------------------------------------------
export const polityka = {
  administrator: 'Wiktor Tusznio, ul. Mariana Markowskiego 10/23, 31-881 Kraków',
  aktualizacja: '8 grudnia 2026',
};
