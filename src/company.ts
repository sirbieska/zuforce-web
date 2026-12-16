// Jedno miejsce na dane firmy. Używają go: stopka, polityka prywatności,
// dane strukturalne (JSON-LD) i llms.txt generowane przy budowaniu.
//
// UZUPEŁNIJ przed publikacją pola oznaczone TODO. Puste pola nie są wyświetlane,
// ale build wypisze ostrzeżenie, dopóki dane wymagane prawem nie zostaną podane.

export const company = {
  brand: 'ZuForce',
  url: 'https://zuforce.pl',

  // TODO: pełna nazwa działalności dokładnie jak w CEIDG, np. „ZuForce Jan Kowalski”.
  legalName: 'ZuForce Piotr Biesiadecki',
  // TODO: NIP (10 cyfr, bez myślników).
  nip: '5632202278',
  // TODO: REGON (9 cyfr) – opcjonalny, ale zalecany.
  regon: '',
  // TODO: adres do doręczeń / siedziby. Jeśli nie chcesz publikować adresu domowego,
  // rozważ adres do doręczeń elektronicznych lub skrytkę; miejscowość jest wymagana.
  street: 'ul. Tulipanowa 13',
  postalCode: '22-100',
  city: 'Chełm',
  region: 'województwo lubelskie',
  country: 'PL',

  phone: '+48 724 666 366',
  phoneHref: 'tel:+48724666366',
  // TODO: rozważ adres we własnej domenie, np. kontakt@zuforce.pl.
  email: 'sirbieska@gmail.com',

  // Czy firma jest czynnym podatnikiem VAT. Wpływa na opis cen (netto / brutto).
  vatPayer: true,
} as const;

export const requiredLegalFields = ['legalName', 'nip', 'street', 'postalCode'] as const;

export function missingLegalFields(): string[] {
  return requiredLegalFields.filter(key => !company[key]);
}

export function mailto(subject?: string, body?: string): string {
  const params = [subject && 'subject=' + encodeURIComponent(subject), body && 'body=' + encodeURIComponent(body)].filter(Boolean);
  return 'mailto:' + company.email + (params.length ? '?' + params.join('&') : '');
}

type Package = {name: string; price: number; lead: string; features: readonly string[]; featured?: boolean};

export const packages: readonly Package[] = [
  {name: 'START', price: 699, lead: 'Wizytówka — dla firmy, która chce zaistnieć w internecie', features: ['Jedna strona z maksymalnie 5 sekcjami', 'Dostosowanie do telefonów', 'Telefon, mapa i formularz lub e-mail', 'Jedna runda poprawek']},
  {name: 'FIRMA', price: 1199, lead: 'Rozbudowana — dla firm, które chcą pokazać więcej usług i realizacji', features: ['Do 4 podstron', 'Galeria realizacji', 'Podstawowe SEO techniczne', 'Dwie rundy poprawek'], featured: true},
  {name: 'PLUS', price: 1799, lead: 'Indywidualna — dla firm, które potrzebują dopracowanej prezentacji', features: ['Do 6 podstron', 'Indywidualny projekt wizualny', 'Galeria, formularz i podstawowe SEO', 'Trzy rundy poprawek']},
];

export const formatPrice = (value: number) => new Intl.NumberFormat('pl-PL').format(value).replace(/ /g, ' ') + ' zł';

// Pytania i odpowiedzi oparte wyłącznie na informacjach, które są już na stronie.
// Te same dane trafiają do sekcji FAQ i do JSON-LD (FAQPage) – muszą być zgodne.
export const faq = [
  {q: 'Ile kosztuje strona internetowa w ZuForce?', a: 'Pakiety zaczynają się od 699 zł netto (START – jedna strona), 1 199 zł netto (FIRMA – do 4 podstron) i 1 799 zł netto (PLUS – do 6 podstron z indywidualnym projektem). To ceny „od”: ostateczną wycenę ustalamy po rozmowie o zakresie.'},
  {q: 'Ile trwa wykonanie strony?', a: 'Zwykle do tygodnia od otrzymania materiałów (tekstów, zdjęć i logo). Przy rozbudowanych projektach termin ustalamy indywidualnie.'},
  {q: 'Czy zajmujecie się też pozycjonowaniem?', a: 'Tak. Każda strona ma w cenie techniczne podstawy SEO, a dla firm, które chcą aktywnie zdobywać wyższe pozycje, oferujemy pozycjonowanie lokalne: optymalizację, Profil Firmy w Google, treści, linki i raporty — jednorazowo lub co miesiąc.'},
  {q: 'Czy domena i hosting są wliczone w cenę?', a: 'Nie. Domena, hosting, dodatkowe integracje i późniejsza opieka są wyceniane osobno. Pomagamy wybrać i kupić domenę oraz hosting, a potem przeprowadzamy publikację.'},
  {q: 'Czy pracujecie z firmami z całej Polski i z zagranicy?', a: 'Tak. Pracujemy zdalnie z klientami z całej Polski i z zagranicy — rozmowy prowadzimy online, a z firmami z okolic Chełma, gdzie mamy siedzibę, chętnie spotykamy się też osobiście.'},
  {q: 'Ile rund poprawek obejmuje projekt?', a: 'Pakiet START obejmuje jedną rundę poprawek, FIRMA – dwie, a PLUS – trzy.'},
  {q: 'Jak zacząć współpracę?', a: 'Najprościej wypełnić brief projektowy (5–10 minut), zadzwonić lub napisać e-mail. Wysłanie briefu nie oznacza zamówienia ani obowiązku zapłaty.'},
  {q: 'Mam już stronę. Czy możecie ją ocenić?', a: 'Tak. Darmowy audyt na zuforce.pl/audyt/ sprawdza szybkość, dostępność, technologię i widoczność w Google (Google Lighthouse) i pokazuje orientacyjny koszt poprawek.'},
] as const;
