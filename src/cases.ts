// Studia przypadków (realizacje). Opisane wyłącznie na podstawie faktów, które są już na stronie.
// TODO (Piotr): dopisz prawdziwe efekty, np. „więcej rezerwacji przez Booksy”, liczby z Search Console
// albo krótką opinię klienta – tylko jeśli klient się na to zgodzi. Nie wpisuj liczb, których nie możesz potwierdzić.

export type CaseStudy = {
  slug: string;
  name: string;
  nameAccent: string;
  industry: string;
  place: string;
  url: string;
  urlLabel: string;
  screenshot: string;
  theme: 'studio' | 'beauty';
  title: string;
  description: string;
  lead: string;
  goal: string[];
  solution: {title: string; text: string}[];
  delivered: string[];
  tech: string[];
  related: {label: string; href: string};
  // Wyniki z Google Search Console klienta. Publikuj tylko za zgodą klienta.
  results?: {period: string; stats: {value: string; label: string}[]; note: string};
};

export const cases: CaseStudy[] = [
  {
    slug: 'studio-k-fryzjer',
    name: 'Studio K',
    nameAccent: 'Fryzjer',
    industry: 'Salon fryzjerski',
    place: 'Chełm',
    url: 'https://studiokfryzjer.pl/',
    urlLabel: 'studiokfryzjer.pl',
    screenshot: 'https://d2ol7oe51mr4n9.cloudfront.net/user_3KllUgA1BOFVg2HVHxrd3geMVxb/699fe9fa-727d-476b-a967-534304a88e44.png',
    theme: 'studio',
    title: 'Strona dla fryzjera w Chełmie — realizacja Studio K Fryzjer | ZuForce',
    description: 'Jak powstała strona internetowa salonu fryzjerskiego Studio K w Chełmie: autorski projekt, wyrazista typografia, przejrzysta nawigacja i wygoda na telefonie.',
    lead: 'Nowoczesna strona internetowa dla salonu fryzjerskiego z Chełma, w której estetyka spotyka się z funkcjonalnością.',
    goal: [
      'Pokazać charakter salonu od pierwszego wejścia na stronę.',
      'Ułatwić klientom znalezienie oferty i kontaktu — także na telefonie.',
      'Zbudować profesjonalny wizerunek marki w internecie.',
    ],
    solution: [
      {title: 'Indywidualna koncepcja', text: 'Projekt od pierwszego pomysłu, bez gotowego szablonu — dopasowany do stylu salonu.'},
      {title: 'Wyrazista typografia', text: 'Duże, eleganckie nagłówki, które budują rozpoznawalny wygląd marki.'},
      {title: 'Przejrzysta nawigacja', text: 'Najważniejsze informacje i kontakt są zawsze na wyciągnięcie ręki.'},
      {title: 'Responsywny design', text: 'Układ dopracowany osobno dla telefonów, tabletów i dużych ekranów.'},
    ],
    delivered: ['Gotowa, opublikowana strona pod własną domeną studiokfryzjer.pl', 'Projekt UI/UX i wdrożenie', 'Wersja dopasowana do telefonów'],
    tech: ['Projekt WWW', 'UI / UX', 'Responsive design', 'Indywidualna koncepcja'],
    related: {label: 'Strony dla salonów beauty', href: '/dla-salonow-beauty/'},
    results: {
      period: 'Google Search Console, ostatnie 3 miesiące (październik–grudzień 2026)',
      stats: [
        {value: '3,59 tys.', label: 'wyświetleń w wynikach Google'},
        {value: '124', label: 'wejść z wyszukiwarki'},
        {value: '3,6', label: 'średnia pozycja w Google'},
        {value: '4,1', label: 'średnia pozycja na frazę „fryzjer chełm” (529 wyświetleń)'},
        {value: '108', label: 'różnych fraz, na które strona się wyświetla'},
      ],
      note: 'Strona pokazuje się w pierwszej piątce Google na najważniejsze lokalne frazy, m.in. „fryzjer chełm” i „salon fryzjerski chełm”.',
    },
  },
  {
    slug: 'ib-brows-lashes',
    name: 'IB',
    nameAccent: 'Brows & Lashes',
    industry: 'Stylizacja brwi i rzęs, szkolenia',
    place: 'Chełm',
    url: 'https://ibbrowschelm.pl/',
    urlLabel: 'ibbrowschelm.pl',
    screenshot: 'https://d2ol7oe51mr4n9.cloudfront.net/user_3KllUgA1BOFVg2HVHxrd3geMVxb/f16caf00-3d86-40da-9bcc-19a1ce550fee.png',
    theme: 'beauty',
    title: 'Strona dla salonu brwi i rzęs w Chełmie — realizacja IB Brows & Lashes | ZuForce',
    description: 'Strona internetowa salonu stylizacji brwi i rzęs oraz szkoleń w Chełmie: rezerwacje Booksy, porównania przed/po, lekka strona statyczna i płynne animacje.',
    lead: 'Elegancka strona dla salonu stylizacji brwi i rzęs oraz szkoleń w Chełmie — od projektu po rezerwację online.',
    goal: [
      'Pokazać efekty zabiegów tak, by klientka od razu zobaczyła jakość pracy.',
      'Skrócić drogę od obejrzenia oferty do rezerwacji wizyty.',
      'Zaprezentować także ofertę szkoleń.',
    ],
    solution: [
      {title: 'Rezerwacja Booksy', text: 'Integracja z systemem Booksy — klientka umawia wizytę bez dzwonienia.'},
      {title: 'Porównania przed/po', text: 'Interaktywny suwak pokazuje efekt zabiegu na jednym zdjęciu.'},
      {title: 'Lekka strona statyczna', text: 'HTML, CSS i JavaScript bez ciężkiego frameworka — szybkie ładowanie na telefonie.'},
      {title: 'Płynne animacje', text: 'Elementy pojawiają się przy przewijaniu (IntersectionObserver), bez spowalniania strony.'},
    ],
    delivered: ['Opublikowana strona z rezerwacją online', 'Prezentacja zabiegów i szkoleń', 'Naturalna zieleń i złote detale zgodne z marką salonu'],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Netlify', 'Booksy'],
    related: {label: 'Strony dla salonów beauty', href: '/dla-salonow-beauty/'},
    results: {
      period: 'Google Search Console, od uruchomienia domeny 25 października 2026',
      stats: [
        {value: '9,2%', label: 'współczynnik klikalności (CTR) w Google'},
        {value: '130', label: 'wyświetleń w pierwszych tygodniach'},
        {value: '6,7', label: 'średnia pozycja — pierwsza strona wyników'},
      ],
      note: 'Nowa domena już w pierwszych tygodniach trafiła na pierwszą stronę Google, a co jedenaste wyświetlenie kończy się wejściem na stronę.',
    },
  },
];
