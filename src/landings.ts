// Treść lokalnych podstron usługowych. Jedno źródło dla komponentu LandingPage,
// danych strukturalnych (JSON-LD) i llms.txt. Nie dopisuj tu wyników, liczb ani gwarancji,
// których nie możesz potwierdzić – Google i klienci to weryfikują.

export type Landing = {
  path: string;
  title: string;          // <title> – fraza na początku
  description: string;    // meta description – zachęta do kliknięcia
  kicker: string;
  h1: string;
  h1Accent: string;
  lead: string;
  serviceType: string;
  highlights: {title: string; text: string}[];
  sections: {kicker: string; title: string; text?: string; items?: {title: string; text: string}[]}[];
  showPackages?: boolean;
  showWork?: boolean;
  faq: {q: string; a: string}[];
  note?: string;
  cta: {title: string; text: string; subject: string};
};

export const deliveryTime = 'Zwykle do tygodnia od otrzymania materiałów (tekstów, zdjęć i logo).';

export const landings: Landing[] = [
  {
    path: '/strony-internetowe-chelm',
    title: 'Strony internetowe Chełm — od 699 zł, gotowe w tydzień | ZuForce',
    description: 'Tworzenie stron internetowych w Chełmie: autorski projekt, wersja na telefon, SEO i pomoc z domeną. Pakiety od 699 zł netto, realizacja zwykle do tygodnia. Zadzwoń lub wypełnij brief.',
    kicker: 'STRONY WWW · CHEŁM I OKOLICE',
    h1: 'Strony internetowe',
    h1Accent: 'w Chełmie.',
    lead: 'Projektuję i buduję strony WWW dla firm z Chełma i okolic: od prostej wizytówki po rozbudowaną stronę z rezerwacjami. Spotkamy się osobiście albo porozmawiamy zdalnie — a gotową stronę masz zwykle w tydzień.',
    serviceType: 'Tworzenie stron internetowych',
    highlights: [
      {title: 'Od 699 zł netto', text: 'Trzy przejrzyste pakiety: START, FIRMA i PLUS. Ostateczną wycenę ustalamy po rozmowie.'},
      {title: 'Gotowe w tydzień', text: 'Realizacja zwykle do tygodnia od otrzymania materiałów.'},
      {title: 'Lokalnie, z Chełma', text: 'Możemy spotkać się osobiście. Pracuję też zdalnie z firmami z całej Polski.'},
      {title: 'SEO od pierwszego dnia', text: 'Strona od razu przygotowana pod Google i narzędzia AI — nie jako dopłata „na później”.'},
    ],
    sections: [
      {
        kicker: 'CO DOSTAJESZ',
        title: 'Strona, która pracuje na Twoją firmę',
        items: [
          {title: 'Autorski projekt', text: 'Bez gotowych szablonów — wygląd dopasowany do Twojej marki i klientów.'},
          {title: 'Wersja na telefon', text: 'Większość klientów szuka usług w telefonie. Strona działa wygodnie na każdym ekranie.'},
          {title: 'Szybkość', text: 'Lekki kod i zoptymalizowane obrazy, bo wolna strona traci klientów i pozycje w Google.'},
          {title: 'Kontakt jednym kliknięciem', text: 'Telefon, formularz, mapa dojazdu, a dla salonów — rezerwacje online, np. Booksy.'},
          {title: 'Pomoc z domeną i hostingiem', text: 'Doradzam wybór, pomagam w zakupie i przeprowadzam publikację krok po kroku.'},
          {title: 'Opieka po starcie', text: 'Aktualizacje, zmiany i rozwój strony na ustalonych wcześniej zasadach.'},
        ],
      },
    ],
    showPackages: true,
    showWork: true,
    faq: [
      {q: 'Ile trwa wykonanie strony internetowej?', a: deliveryTime + ' Przy rozbudowanych projektach termin ustalamy indywidualnie.'},
      {q: 'Ile kosztuje strona internetowa w Chełmie?', a: 'Pakiety zaczynają się od 699 zł netto (START), 1 199 zł netto (FIRMA) i 1 799 zł netto (PLUS). Do cen doliczany jest VAT. Domena, hosting i późniejsza opieka są wyceniane osobno.'},
      {q: 'Czy możemy spotkać się osobiście?', a: 'Tak. Działam w Chełmie i chętnie spotkam się z firmami z Chełma i okolic. Jeśli wolisz, wszystko załatwimy zdalnie.'},
      {q: 'Czy strona będzie widoczna w Google?', a: 'Każda strona ma techniczne podstawy SEO: szybkie ładowanie, poprawne nagłówki, opisy, mapę strony i dane strukturalne. Jeśli chcesz walczyć o konkretne frazy, możemy dodać pozycjonowanie.'},
    ],
    cta: {title: 'Porozmawiajmy o Twojej stronie', text: 'Opowiedz, czym zajmuje się Twoja firma — przygotuję propozycję i wycenę bez zobowiązań.', subject: 'Strona internetowa — Chełm'},
  },
  {
    path: '/pozycjonowanie-chelm',
    title: 'Pozycjonowanie stron Chełm — SEO lokalne i Google Maps | ZuForce',
    description: 'Pozycjonowanie stron internetowych w Chełmie: audyt i optymalizacja, Profil Firmy w Google, treści pod lokalne frazy, linki i raporty. Jednorazowo lub co miesiąc. Zacznij od darmowego audytu.',
    kicker: 'POZYCJONOWANIE · SEO LOKALNE CHEŁM',
    h1: 'Pozycjonowanie stron',
    h1Accent: 'w Chełmie.',
    lead: 'Pomagam firmom z Chełma i okolic być wyżej w Google i w Mapach Google — tam, gdzie klienci szukają usług „w okolicy”. Zaczynamy od audytu, a potem wybierasz: jednorazowa optymalizacja albo stała opieka co miesiąc.',
    serviceType: 'Pozycjonowanie stron internetowych (SEO)',
    highlights: [
      {title: 'Zaczynamy od audytu', text: 'Darmowy audyt pokazuje szybkość, błędy techniczne i widoczność Twojej strony.'},
      {title: 'SEO lokalne', text: 'Frazy typu „usługa + Chełm” i wizytówka w Mapach Google.'},
      {title: 'Jednorazowo lub co miesiąc', text: 'Optymalizacja „na start” albo stała praca i raporty.'},
      {title: 'Widoczność w AI', text: 'Strona czytelna także dla ChatGPT, Gemini i innych narzędzi AI.'},
    ],
    sections: [
      {
        kicker: 'ZAKRES USŁUG',
        title: 'Co robię w ramach pozycjonowania',
        items: [
          {title: 'Audyt i optymalizacja techniczna', text: 'Szybkość i Core Web Vitals, poprawne indeksowanie, mapa strony, nagłówki, przekierowania, wersja mobilna.'},
          {title: 'Profil Firmy w Google', text: 'Założenie lub uporządkowanie wizytówki w Mapach Google: kategorie, usługi, zdjęcia, godziny i zbieranie opinii.'},
          {title: 'Treści pod lokalne frazy', text: 'Podstrony i opisy usług pod to, czego naprawdę szukają klienci, np. „fryzjer Chełm” czy „remonty Chełm”.'},
          {title: 'Dane strukturalne i AI', text: 'Schema.org (firma, usługi, FAQ) i llms.txt, aby Google i narzędzia AI dobrze rozumiały Twoją ofertę.'},
          {title: 'Linki i katalogi lokalne', text: 'Spójne dane firmy (nazwa, adres, telefon) w katalogach i serwisach branżowych oraz wartościowe odnośniki.'},
          {title: 'Analityka i raporty', text: 'Konfiguracja Google Search Console i regularne raporty: frazy, pozycje, kliknięcia i plan dalszych działań.'},
        ],
      },
      {
        kicker: 'SEO W KAŻDEJ STRONIE ZUFORCE',
        title: 'Nawet bez abonamentu startujesz z dobrym SEO',
        text: 'Każda strona z pakietów START, FIRMA i PLUS ma w cenie techniczne podstawy SEO: treść widoczną dla wyszukiwarek bez JavaScriptu, tytuły i opisy podstron, mapę strony, dane strukturalne, szybkie ładowanie i wersję mobilną. Pozycjonowanie to kolejny krok — dla firm, które chcą aktywnie zdobywać wyższe pozycje na konkretne frazy.',
      },
    ],
    faq: [
      {q: 'Ile kosztuje pozycjonowanie strony w Chełmie?', a: 'Cena zależy od strony, branży i konkurencji. Wycenę przygotowuję indywidualnie po bezpłatnym audycie — jako jednorazową optymalizację albo miesięczną opiekę.'},
      {q: 'Kiedy widać efekty pozycjonowania?', a: 'Poprawki techniczne Google zwykle uwzględnia w ciągu kilku tygodni. Wyższe pozycje na konkurencyjne frazy to praca na kilka miesięcy. Każdy miesiąc podsumowuję raportem.'},
      {q: 'Czy gwarantujesz pierwsze miejsce w Google?', a: 'Nie. Nikt uczciwy nie może tego zagwarantować, bo o kolejności wyników decyduje Google. Gwarantuję rzetelną pracę, przejrzyste raporty i działania zgodne z wytycznymi Google.'},
      {q: 'Czy pozycjonujecie strony, których nie wykonało ZuForce?', a: 'Tak. Zaczynamy od audytu obecnej strony. Jeśli jej technologia mocno ogranicza SEO, powiem o tym otwarcie i zaproponuję rozwiązanie.'},
      {q: 'Czym jest Profil Firmy w Google i czy go potrzebuję?', a: 'To wizytówka Twojej firmy w Mapach Google i w wynikach lokalnych. Dla firm obsługujących klientów w Chełmie to często najważniejsze źródło telefonów — pomagam ją założyć i rozwijać.'},
    ],
    note: 'Pozycjonowanie nie gwarantuje konkretnych pozycji w Google. Działam zgodnie z wytycznymi Google dla webmasterów.',
    cta: {title: 'Sprawdźmy, gdzie jesteś w Google', text: 'Zacznij od darmowego audytu albo napisz, jakie usługi chcesz promować — przygotuję plan i wycenę.', subject: 'Pozycjonowanie — Chełm'},
  },
];
