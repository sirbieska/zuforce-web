// Artykuły bloga. Każdy wpis = jedna podstrona /blog/<slug>/ + dane strukturalne BlogPosting.
// Ceny i procedury (np. weryfikacja w Google) zmieniają się – sprawdzaj treść przed publikacją
// i aktualizuj pole `updated`.

export type Block =
  | {type: 'p'; text: string}
  | {type: 'h2'; text: string}
  | {type: 'ul' | 'ol'; items: string[]}
  | {type: 'tip'; title: string; text: string}
  | {type: 'cta'; text: string; href: string; label: string}
  | {type: 'img'; src: string; alt: string; caption?: string; width: number; height: number}
  | {type: 'pair'; images: {src: string; alt: string}[]; caption?: string};

export type Post = {
  slug: string;
  title: string;          // <title>
  h1: string;
  description: string;
  excerpt: string;
  published: string;      // RRRR-MM-DD
  updated: string;
  readingMinutes: number;
  tag: string;
  cover?: string;
  body: Block[];
};

export const author = {name: 'Piotr Biesiadecki', role: 'założyciel ZuForce'};

export const posts: Post[] = [
  {
    slug: 'mikolajkowe-kolo-losowanie-prezentow-dla-klasy',
    title: 'Mikołajkowe koło — darmowe losowanie prezentów dla klasy online | ZuForce',
    h1: 'Mikołajkowe koło: darmowe losowanie prezentów dla klasy i znajomych',
    description: 'Darmowa aplikacja ZuForce do losowania mikołajek: koło fortuny na jednym telefonie albo pokój online z prywatnymi PIN-ami. Nikt nie wylosuje siebie. Instrukcja krok po kroku.',
    excerpt: 'Koło fortuny na jednym telefonie albo pokój online z prywatnymi PIN-ami. Nikt nie wylosuje siebie, a każdy dostaje i daje jeden prezent. Zagraj za darmo.',
    published: '2026-12-17',
    updated: '2026-12-17',
    readingMinutes: 4,
    tag: 'Aplikacje',
    cover: '/portfolio-apps/mikolajki-kolo.jpg',
    body: [
      {type: 'p', text: 'Losowanie mikołajek z karteczek w czapce zawsze kończy się tak samo: ktoś wylosuje siebie, ktoś zgubi karteczkę, a ktoś inny akurat jest chory. Dlatego zrobiliśmy Mikołajkowe koło — darmową aplikację, która losuje pary uczciwie i bez kłopotu. Każdy przygotowuje jeden prezent i każdy jeden otrzymuje.'},
      {type: 'cta', text: 'Aplikacja jest darmowa i działa w przeglądarce — bez instalacji i bez zakładania konta.', href: '/mikolajki/', label: 'Zagraj w Mikołajkowe koło'},
      {type: 'img', src: '/portfolio-apps/mikolajki-kolo.jpg', alt: 'Mikołajkowe koło fortuny z numerami z dziennika', caption: 'Koło fortuny z numerami z dziennika — kolejna osoba kręci kołem.', width: 1030, height: 625},
      {type: 'h2', text: 'Dwa sposoby losowania'},
      {type: 'ul', items: [
        'Koło na jednym telefonie lub tablicy interaktywnej — idealne w klasie: wszyscy są na miejscu i po kolei kręcą kołem.',
        'Pokój online — gdy gracie na odległość: każdy odkrywa swój wynik na własnym telefonie, kiedy ma chwilę.',
      ]},
      {type: 'h2', text: 'Jak losować na jednym urządzeniu (w klasie)'},
      {type: 'ol', items: [
        'Wejdź na zuforce.pl/mikolajki.',
        'Wybierz, kto bierze udział: „Numery z dziennika” (wpisz liczbę osób w klasie) albo „Lista osób” (wpisz imiona, po jednej osobie w wierszu).',
        'Kliknij „Rozpocznij losowanie”. Na ekranie pojawi się koło i numer osoby, której jest teraz kolej.',
        'Ta osoba podchodzi i klika „Zakręć kołem”. Koło zatrzymuje się na osobie, dla której przygotuje prezent.',
        'Zapamiętaj wynik, a potem kliknij „Ukryj wynik i przekaż ekran” — kolejna osoba nie zobaczy, kogo wylosowałeś.',
        'Powtarzajcie, aż wszyscy wylosują. Przycisk „Zacznij od nowa” czyści losowanie.',
      ]},
      {type: 'img', src: '/portfolio-apps/mikolajki-wynik.jpg', alt: 'Wynik losowania w Mikołajkowym kole', caption: 'Wynik widzi tylko osoba, która kręciła. Potem ukrywa go jednym kliknięciem.', width: 1030, height: 625},
      {type: 'h2', text: 'Jak losować online (na odległość)'},
      {type: 'ol', items: [
        'Wejdź na zuforce.pl/mikolajki/online i wybierz „Jestem gospodarzem”.',
        'Wpisz imiona lub nicki uczestników — od 2 do 60 osób, po jednej w wierszu. Jeśli też bierzesz udział, dopisz siebie.',
        'Kliknij „Utwórz pokój i wylosuj pary”. Pary zostaną wylosowane od razu, a pokój będzie dostępny przez 7 dni.',
        'Dostaniesz numer pokoju i osobny, prywatny PIN dla każdej osoby. Wyślij każdemu jego zaproszenie w prywatnej wiadomości.',
        'Uczestnik wybiera „Mam PIN”, wpisuje numer pokoju i swój PIN, a potem klika „Odkryj, komu robię prezent”.',
      ]},
      {type: 'img', src: '/portfolio-apps/mikolajki-online.jpg', alt: 'Pokój online w Mikołajkowym kole', caption: 'Pokój online: każdy odkrywa swój wynik na własnym telefonie.', width: 1030, height: 625},
      {type: 'tip', title: 'Uczciwie i prywatnie', text: 'Aplikacja pilnuje, żeby nikt nie wylosował samego siebie. W pokoju online wynik zobaczy tylko osoba, która zna numer pokoju i swój PIN — dlatego wysyłaj zaproszenia każdemu osobno. Do losowania wystarczą imiona lub pseudonimy, bez nazwisk.'},
      {type: 'h2', text: 'Dla kogo?'},
      {type: 'p', text: 'Dla wychowawców i rodziców, którzy organizują klasowe mikołajki, dla firm i zespołów przed świątecznym spotkaniem i dla znajomych, którzy mieszkają daleko od siebie. Aplikacja powstała w ZuForce — tak samo szybko możemy zbudować narzędzie dla Twojej szkoły albo firmy.'},
      {type: 'cta', text: 'Gotowi na losowanie?', href: '/mikolajki/', label: 'Otwórz Mikołajkowe koło'},
    ],
  },
  {
    slug: 'zuforce-nauka-gry-edukacyjne-dla-klasy',
    title: 'ZuForce Nauka — gry edukacyjne z AI dla szkoły podstawowej (klasy 3–8) | ZuForce',
    h1: 'ZuForce Nauka: gry edukacyjne z AI, w których dzieci rywalizują, wygrywają nagrody i zdobywają wiedzę',
    description: 'Sześć autorskich gier: wyścigi z mnożenia i dzielenia, Zbieracz punktów, angielski, polski i lektura. Każdy etap ocenia postępy dziecka, a kolejne, trudniejsze poziomy generuje AI (Claude i ChatGPT). Korzystają już dwie klasy trzecie.',
    excerpt: 'Wyścigi z mnożenia i dzielenia, angielski, polski i lektura. Dzieci rywalizują, grają o nagrody i zdobywają wiedzę, a AI (Claude i ChatGPT) tworzy dla nich coraz trudniejsze poziomy.',
    published: '2026-12-17',
    updated: '2026-12-17',
    readingMinutes: 6,
    tag: 'Realizacje',
    cover: '/portfolio-apps/school-game.jpg',
    body: [
      {type: 'p', text: 'Powtórka przed sprawdzianem rzadko bywa ulubionym zajęciem ośmiolatka. Postanowiliśmy to zmienić. Strefa Nauki ZuForce to zestaw gier, w których dzieci rywalizują ze sobą, grają o nagrody i — prawie przy okazji — zdobywają wiedzę potrzebną na sprawdzian.'},
      {type: 'tip', title: 'W skrócie', text: 'Z aplikacji korzystają już dwie klasy trzecie. Dzieci aktywnie przygotowują się do sprawdzianów, grając i rywalizując. Każdy etap ocenia postępy dziecka, a kolejne, coraz trudniejsze poziomy pytań automatycznie generuje AI — zintegrowaliśmy Claude i ChatGPT.'},
      {type: 'img', src: '/portfolio-apps/school-game.jpg', alt: 'Wyścig mnożenia w ZuForce Nauka', caption: 'Wyścig mnożenia: dziesięć działań na czas (dane demonstracyjne).', width: 1030, height: 625},
      {type: 'h2', text: 'Sześć gier — każda jest inna'},
      {type: 'p', text: 'Nie ma tu jednego quizu w sześciu kolorach. Każda gra jest unikalna: ma własne zasady, własny rodzaj wyzwania i własny ranking.'},
      {type: 'ul', items: [
        '⏱️ Wyścig mnożenia — 10 działań na czas. Zegar biegnie do ostatniej poprawnej odpowiedzi, a podpowiedź pojawia się dopiero po błędzie. Każdy zakres (np. mnożenie przez 7) ma osobny ranking najszybszej dziesiątki.',
        '➗ Wyścig dzielenia — te same emocje, tylko z dzieleniem, także z osobnymi rankingami dla zakresów.',
        '⭐ Zbieracz punktów — quiz mieszany: pytania z angielskiego, mnożenia i dzielenia w jednej rundzie. Za każdą poprawną odpowiedź 10 punktów, a błędy poprawia się, aż wszystkie zadania będą rozwiązane.',
        '🇬🇧 Angielski — 20 zadań z materiału działu przed sprawdzianem: tłumaczenie słów w obie strony, uzupełnianie luk, odpowiedzi Yes lub No i odsłuchanie wymowy.',
        '📝 Polski na 6! — 20 zadań z języka polskiego, do zdobycia 200 punktów.',
        '📚 Dzieci z Bullerbyn — quiz ze znajomości lektury, który sprawdza, czy książka naprawdę została przeczytana.',
      ]},
      {type: 'p', text: 'Do tego klasowe dodatki, takie jak tabliczka mnożenia z gwiazdkami za każdą dobrą odpowiedź czy klasowe losowanie mikołajkowe.'},
      {type: 'pair', images: [
        {src: '/portfolio-apps/school-english.jpg', alt: 'Zadanie z angielskiego w ZuForce Nauka'},
        {src: '/portfolio-apps/school-hub.jpg', alt: 'Panel ucznia z rekordami i rankingiem klasy'},
      ], caption: 'Angielski przed sprawdzianem i panel ucznia z rankingiem klasy (dane demonstracyjne).'},
      {type: 'h2', text: 'Rywalizacja i nagrody, które motywują'},
      {type: 'p', text: 'Każda ukończona runda daje punkty do ogólnego rankingu aktywności klasy, z podium dla najlepszej trójki. Osobne mini-rankingi pokazują liderów w każdej grze, a panel ucznia zbiera historię gier i rekordy. Dzieci grają o nagrody, porównują wyniki z kolegami — i chcą zagrać jeszcze raz.'},
      {type: 'h2', text: 'AI, które dopasowuje poziom do dziecka'},
      {type: 'ul', items: [
        'Każdy kolejny etap ocenia postępy dziecka.',
        'Na tej podstawie gra dodaje coraz trudniejsze poziomy pytań — tak, żeby było wyzwanie, ale nie frustracja.',
        'Nowe poziomy są automatycznie generowane przez AI. Do gry zintegrowaliśmy modele Claude i ChatGPT.',
      ]},
      {type: 'h2', text: 'Bezpieczeństwo dzieci na pierwszym miejscu'},
      {type: 'ul', items: [
        'Do klasy dołącza się kodem zaproszenia, a nowych klas i nauczycieli nie da się zarejestrować samodzielnie.',
        'W rankingu widać tylko imię lub pseudonim — aplikacja prosi, żeby nie wpisywać nazwiska.',
        'Ranking jest widoczny wyłącznie dla członków klasy, a w aplikacji nie ma reklam.',
        'Zapomniane hasło ustawia opiekun klasy. Sesja jest chroniona bezpiecznymi ciasteczkami.',
      ]},
      {type: 'img', src: '/portfolio-apps/school-login.jpg', alt: 'Ekran logowania do Strefy Nauki ZuForce', caption: 'Jedno konto na telefonie, tablecie i komputerze.', width: 1030, height: 471},
      {type: 'h2', text: 'Projekt na lata: klasy 3–8'},
      {type: 'p', text: 'Strefa Nauki cały czas się rozwija. To długi projekt, rozpisany na wiele lat: chcemy objąć nim całą szkołę podstawową, od klasy trzeciej do ósmej — z nowymi przedmiotami, lekturami i grami dopasowanymi do programu każdej klasy.'},
      {type: 'cta', text: 'Szkoła, nauczyciel albo rodzic z pomysłem na własną aplikację edukacyjną?', href: '/brief/', label: 'Opowiedz o swoim pomyśle'},
    ],
  },

  {
    slug: 'zuforce-fit-dziennik-treningowy',
    title: 'ZuForce Fit — aplikacja treningowa z agentem AI, który analizuje postępy | ZuForce',
    h1: 'ZuForce Fit: dziennik treningowy z osobistym trenerem AI',
    description: 'ZuForce Fit łączy się z AI: na bieżąco analizuje postępy i posiłki, wyznacza nowe cele, proponuje plan żywieniowy i treningowy, a agent AI jest Twoim osobistym motywatorem i trenerem.',
    excerpt: 'Treningi, posiłki i postępy w jednym miejscu — a do tego AI, które analizuje Twoje wyniki, wyznacza nowe cele i układa plan. Agent AI jest Twoim osobistym trenerem i motywatorem.',
    published: '2026-12-17',
    updated: '2026-12-17',
    readingMinutes: 4,
    tag: 'Realizacje',
    cover: '/portfolio-apps/fit-weight.jpg',
    body: [
      {type: 'p', text: 'ZuForce Fit zaczął się od planu treningowego jednej osoby i prostej potrzeby: mieć treningi, posiłki i postępy w jednym miejscu, na telefonie i bez reklam. Dziś to coś więcej niż dziennik — aplikacja łączy się z AI i z tygodnia na tydzień nabiera kształtów.'},
      {type: 'tip', title: 'W skrócie', text: 'AI na bieżąco analizuje postępy i jedzenie, wyznacza nowe cele oraz proponuje nowy plan żywieniowy i treningowy. Agent AI jest Twoim osobistym motywatorem i trenerem.'},
      {type: 'pair', images: [
        {src: '/portfolio-apps/fit-weight.jpg', alt: 'Wykres postępów w ZuForce Fit'},
        {src: '/portfolio-apps/fit-food.jpg', alt: 'Dziennik posiłków w ZuForce Fit'},
      ], caption: 'Postępy na wykresie i dziennik posiłków (dane demonstracyjne).'},
      {type: 'h2', text: 'AI, które pracuje razem z Tobą'},
      {type: 'ul', items: [
        'Na bieżąco analizuje postępy: pomiary, treningi i ich regularność.',
        'Analizuje jedzenie — kalorie i makroskładniki z dziennika posiłków.',
        'Wyznacza nowe cele, gdy poprzednie są już w zasięgu.',
        'Proponuje nowy plan żywieniowy i treningowy dopasowany do Twoich wyników.',
      ]},
      {type: 'h2', text: 'Agent AI: osobisty motywator i trener'},
      {type: 'p', text: 'W aplikacji działa agent AI, z którym rozmawiasz jak z trenerem. Podpowie, co zmienić w planie, przypomni o celu, kiedy brakuje motywacji, i wyjaśni, skąd biorą się wyniki. To jak trener personalny w kieszeni — dostępny o każdej porze.'},
      {type: 'h2', text: 'Trening krok po kroku'},
      {type: 'ul', items: [
        'Plany treningowe całego ciała z seriami, aerobami i ćwiczeniami na czas.',
        'Kalendarz z zaplanowanymi i wykonanymi treningami dzień po dniu.',
        'Zapis ciężaru i powtórzeń w każdej serii, z podpowiedzią wyników z poprzedniego treningu.',
        'Demonstracje ćwiczeń na telefonie — widać, jak poprawnie wykonać ruch.',
        'Wspólna historia treningów siłowych i cardio.',
      ]},
      {type: 'h2', text: 'Posiłki i postępy'},
      {type: 'p', text: 'Dziennik posiłków zapisuje kalorie i makroskładniki, a ulubione dania dodasz jednym kliknięciem z szybkiej listy. Pomiary trafiają na wykres z wyborem zakresu czasu, a podsumowanie postępów można pobrać jako prywatny raport.'},
      {type: 'h2', text: 'Prywatność'},
      {type: 'ul', items: [
        'Logowanie e-mailem i hasłem, bez publicznej rejestracji.',
        'Reguły bezpieczeństwa bazy (Row Level Security) pozwalają każdemu widzieć wyłącznie własne wpisy.',
        'Bez reklam.',
      ]},
      {type: 'h2', text: 'Co może powstać dla Ciebie?'},
      {type: 'p', text: 'Na tym samym fundamencie zbudujemy aplikację dla trenera personalnego, klubu albo siłowni: z Twoimi planami, Twoimi ćwiczeniami i agentem AI, który prowadzi podopiecznych między treningami.'},
      {type: 'cta', text: 'Trener lub klub z pomysłem na aplikację z AI?', href: '/brief/', label: 'Porozmawiajmy o projekcie'},
    ],
  },

  {
    slug: 'ile-kosztuje-strona-internetowa',
    title: 'Ile kosztuje strona internetowa w 2027? Ceny i co wpływa na koszt | ZuForce',
    h1: 'Ile kosztuje strona internetowa w 2027 roku?',
    description: 'Od czego zależy cena strony WWW dla małej firmy, jakie są koszty stałe (domena, hosting, opieka) i o co zapytać wykonawcę, zanim podpiszesz umowę.',
    excerpt: 'Od czego zależy cena strony dla małej firmy, ile kosztuje utrzymanie i o co zapytać wykonawcę, zanim podpiszesz umowę.',
    published: '2026-12-17',
    updated: '2026-12-17',
    readingMinutes: 6,
    tag: 'Koszty',
    body: [
      {type: 'p', text: 'To pierwsze pytanie, które słyszę od właścicieli firm. Uczciwa odpowiedź brzmi: to zależy — ale od rzeczy, które da się łatwo nazwać. Poniżej wyjaśniam, za co płacisz, jakie koszty pojawiają się co roku i jak porównać oferty, żeby nie przepłacić ani nie kupić strony, z której nic nie będzie.'},
      {type: 'h2', text: 'Od czego zależy cena strony internetowej?'},
      {type: 'ul', items: [
        'Zakres: jedna strona-wizytówka kosztuje mniej niż serwis z kilkoma podstronami usług, galerią i blogiem.',
        'Projekt: gotowy szablon jest tańszy, autorski projekt dopasowany do marki wymaga więcej pracy.',
        'Funkcje: rezerwacje online (np. Booksy), formularze, wersje językowe, sklep lub płatności podnoszą cenę.',
        'Treści: jeśli masz teksty, zdjęcia i logo, praca idzie szybciej. Pisanie tekstów i sesja zdjęciowa to osobny koszt.',
        'SEO: techniczne podstawy powinny być w cenie każdej strony. Aktywne pozycjonowanie na konkretne frazy to osobna usługa.',
      ]},
      {type: 'h2', text: 'Ile kosztuje strona w ZuForce?'},
      {type: 'p', text: 'Moje pakiety mają ceny „od”, podane netto: START od 699 zł (jedna strona do 5 sekcji), FIRMA od 1 199 zł (do 4 podstron, galeria, podstawowe SEO) i PLUS od 1 799 zł (do 6 podstron, indywidualny projekt). Do cen doliczany jest VAT. Ostateczna wycena zależy od zakresu, który ustalamy po rozmowie. Gotową stronę oddaję zwykle w ciągu tygodnia od otrzymania materiałów.'},
      {type: 'cta', text: 'Chcesz poznać cenę swojej strony?', href: '/brief/', label: 'Wypełnij brief — 5–10 minut'},
      {type: 'h2', text: 'Koszty stałe: domena, hosting i opieka'},
      {type: 'p', text: 'Sama budowa strony to nie wszystko. Co roku zapłacisz za domenę (adres, np. twojafirma.pl) i hosting (serwer, na którym działa strona). Dla małej strony firmowej to zwykle od kilkudziesięciu do kilkuset złotych rocznie, w zależności od dostawcy i parametrów — warto sprawdzić cenę odnowienia, a nie tylko promocję na pierwszy rok. Do tego może dojść opieka techniczna: aktualizacje, kopie zapasowe i drobne zmiany treści.'},
      {type: 'tip', title: 'Ważne', text: 'Domena powinna być zarejestrowana na Ciebie lub Twoją firmę, nie na wykonawcę. To Twój adres w internecie — przy zmianie firmy nie możesz go stracić.'},
      {type: 'h2', text: 'Na co uważać przy bardzo tanich ofertach?'},
      {type: 'ul', items: [
        'Strona „za darmo” w abonamencie, której nie możesz zabrać do innego wykonawcy.',
        'Brak wersji mobilnej lub wolne ładowanie — klienci szukają usług głównie w telefonie.',
        'Treść niewidoczna dla Google (np. strona widoczna tylko po uruchomieniu JavaScriptu bez prerenderingu).',
        'Brak polityki prywatności przy formularzu kontaktowym.',
        'Brak umowy, która mówi, kto ma prawa do projektu i dostęp do panelu.',
      ]},
      {type: 'h2', text: 'O co zapytać wykonawcę przed podpisaniem umowy?'},
      {type: 'ol', items: [
        'Co dokładnie jest w cenie, a co jest płatne osobno?',
        'Ile rund poprawek obejmuje projekt?',
        'Kiedy strona będzie gotowa i od czego zależy termin?',
        'Czy dostanę dostęp administratora, kod i prawa do projektu?',
        'Na kogo będzie zarejestrowana domena i hosting?',
        'Ile kosztuje późniejsza opieka i zmiany treści?',
        'Czy strona będzie miała podstawy SEO i politykę prywatności?',
      ]},
      {type: 'p', text: 'Jeśli masz już stronę i zastanawiasz się, czy warto ją poprawić, czy zbudować od nowa, zacznij od darmowego audytu — w kilkadziesiąt sekund zobaczysz ocenę szybkości, SEO i dostępności.'},
      {type: 'cta', text: 'Sprawdź swoją obecną stronę za darmo.', href: '/audyt/', label: 'Uruchom darmowy audyt'},
    ],
  },
  {
    slug: 'jak-zalozyc-profil-firmy-w-google',
    title: 'Jak założyć Profil Firmy w Google? Instrukcja krok po kroku | ZuForce',
    h1: 'Jak założyć Profil Firmy w Google — krok po kroku',
    description: 'Instrukcja dla małych firm: jak założyć i zweryfikować Profil Firmy w Google (wizytówkę w Mapach), jak ukryć adres domowy i jak zbierać opinie klientów.',
    excerpt: 'Wizytówka w Mapach Google to dla lokalnej firmy często najważniejsze źródło telefonów. Zobacz, jak ją założyć, zweryfikować i rozwijać.',
    published: '2026-12-17',
    updated: '2026-12-17',
    readingMinutes: 5,
    tag: 'SEO lokalne',
    body: [
      {type: 'p', text: 'Gdy ktoś wpisuje w Google „fryzjer Chełm” albo „strony internetowe Chełm”, nad zwykłymi wynikami często widzi mapkę z kilkoma firmami. To właśnie Profil Firmy w Google (dawniej Google Moja Firma). Jest bezpłatny, a dla firm obsługujących klientów lokalnie bywa ważniejszy niż sama strona internetowa.'},
      {type: 'tip', title: 'Zanim zaczniesz', text: 'Google co jakiś czas zmienia wygląd panelu i dostępne metody weryfikacji. Nazwy przycisków mogą się nieco różnić od opisanych poniżej.'},
      {type: 'h2', text: 'Krok 1. Wejdź na business.google.com'},
      {type: 'p', text: 'Zaloguj się kontem Google, którym chcesz zarządzać firmą. Najlepiej użyj konta firmowego, do którego zawsze będziesz mieć dostęp. Wpisz nazwę firmy — jeśli Google już ją zna, możesz przejąć istniejący profil zamiast tworzyć nowy.'},
      {type: 'h2', text: 'Krok 2. Wybierz kategorię'},
      {type: 'p', text: 'Kategoria główna ma duży wpływ na to, przy jakich wyszukiwaniach pojawi się Twoja firma. Wybierz najdokładniejszą, np. „Projektant stron internetowych” zamiast ogólnego „Firma”. Dodatkowe kategorie możesz dodać później.'},
      {type: 'h2', text: 'Krok 3. Lokalizacja albo obszar działania'},
      {type: 'p', text: 'Jeśli klienci przychodzą do Ciebie (salon, sklep), podaj adres. Jeśli to Ty jeździsz do klientów albo pracujesz zdalnie, wybierz opcję obszaru działania i wskaż miasta, np. Chełm i okolice. Wtedy adres nie będzie widoczny publicznie — to dobre rozwiązanie dla firm prowadzonych z domu.'},
      {type: 'h2', text: 'Krok 4. Telefon i strona internetowa'},
      {type: 'p', text: 'Podaj numer telefonu i adres strony. Nazwa firmy, adres i telefon powinny być zapisane tak samo w profilu, na stronie i w innych katalogach — taka spójność pomaga Google ufać Twoim danym.'},
      {type: 'h2', text: 'Krok 5. Weryfikacja'},
      {type: 'p', text: 'Google musi potwierdzić, że firma istnieje i należy do Ciebie. W zależności od firmy może zaproponować m.in. nagranie krótkiego filmu, SMS lub połączenie telefoniczne, e-mail albo kartę pocztową. Do czasu weryfikacji profil nie jest w pełni widoczny.'},
      {type: 'h2', text: 'Krok 6. Uzupełnij profil do końca'},
      {type: 'ul', items: [
        'Godziny otwarcia lub dostępności.',
        'Usługi z krótkimi opisami — używaj słów, które wpisują klienci.',
        'Zdjęcia: logo, zdjęcie w tle, realizacje, wnętrze lub zespół.',
        'Opis firmy: czym się zajmujesz, dla kogo i gdzie.',
      ]},
      {type: 'h2', text: 'Krok 7. Zbieraj opinie i odpowiadaj na nie'},
      {type: 'p', text: 'Opinie to jeden z najważniejszych czynników w wynikach lokalnych. Po zakończonej usłudze wyślij klientowi link do wystawienia opinii (znajdziesz go w panelu profilu). Odpowiadaj na każdą opinię — także krytyczną — spokojnie i rzeczowo. Nie kupuj opinii i nie proś o nie w zamian za rabat: to narusza zasady Google.'},
      {type: 'tip', title: 'Wskazówka', text: 'Raz w tygodniu dodaj aktualność lub nowe zdjęcie realizacji. Aktywny profil częściej przyciąga uwagę klientów.'},
      {type: 'cta', text: 'Chcesz, żebym założył i poprowadził Twój profil?', href: '/pozycjonowanie-chelm/', label: 'Zobacz pozycjonowanie lokalne'},
    ],
  },
];
