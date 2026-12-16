// Artykuły bloga. Każdy wpis = jedna podstrona /blog/<slug>/ + dane strukturalne BlogPosting.
// Ceny i procedury (np. weryfikacja w Google) zmieniają się – sprawdzaj treść przed publikacją
// i aktualizuj pole `updated`.

export type Block =
  | {type: 'p'; text: string}
  | {type: 'h2'; text: string}
  | {type: 'ul' | 'ol'; items: string[]}
  | {type: 'tip'; title: string; text: string}
  | {type: 'cta'; text: string; href: string; label: string}
  | {type: 'img'; src: string; alt: string; caption?: string; width: number; height: number};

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
    slug: 'zuforce-nauka-gry-edukacyjne-dla-klasy',
    title: 'ZuForce Nauka — gry edukacyjne, którymi trzecioklasiści ćwiczą przed sprawdzianem | ZuForce',
    h1: 'ZuForce Nauka: jak dwie klasy trzecie ćwiczą do sprawdzianów, grając',
    description: 'Jak powstała Strefa Nauki ZuForce: wyścig z tabliczką mnożenia, próbne testy z angielskiego, rekordy i ranking klasy. Z aplikacji korzystają już dwie klasy trzecie.',
    excerpt: 'Wyścig z mnożeniem, próbny test z angielskiego i ranking klasy. Z aplikacji korzystają już dwie klasy trzecie — dzieci przygotowują się do sprawdzianów, grając i rywalizując.',
    published: '2026-12-17',
    updated: '2026-12-17',
    readingMinutes: 5,
    tag: 'Realizacje',
    cover: '/portfolio-apps/school-game.jpg',
    body: [
      {type: 'p', text: 'Powtórka przed sprawdzianem rzadko bywa ulubionym zajęciem ośmiolatka. Postanowiliśmy to zmienić: zamiast kolejnej karty pracy — krótkie gry na czas, własne rekordy i ranking klasy. Tak powstała Strefa Nauki ZuForce, aplikacja webowa dostępna pod adresem zuforce.pl/nauka.'},
      {type: 'tip', title: 'W skrócie', text: 'Z aplikacji korzystają już dwie klasy trzecie. Dzieci aktywnie przygotowują się do sprawdzianów, grając w gry i rywalizując o rekordy klasy.'},
      {type: 'img', src: '/portfolio-apps/school-login.jpg', alt: 'Ekran logowania do Strefy Nauki ZuForce', caption: 'Strefa Nauki: jedno konto na telefonie, tablecie i komputerze.', width: 1030, height: 471},
      {type: 'h2', text: 'Gry dobrane do materiału klasy'},
      {type: 'ul', items: [
        'Wyścig z tabliczką mnożenia — dziesięć działań na czas. Po pomyłce pojawia się podpowiedź, a zegar biegnie dalej.',
        'Angielski przed sprawdzianem — dwadzieścia zadań z materiału działu: tłumaczenie słów w obie strony, uzupełnianie luk, odpowiedzi Yes lub No i odsłuchanie wymowy.',
        'Quiz mieszany, który łączy angielski, mnożenie i dzielenie.',
        'Tabliczka mnożenia z punktami i gwiazdkami za każdą dobrą odpowiedź.',
      ]},
      {type: 'img', src: '/portfolio-apps/school-english.jpg', alt: 'Zadanie z angielskiego w ZuForce Nauka', caption: 'Próba przed sprawdzianem z angielskiego (dane demonstracyjne).', width: 1030, height: 625},
      {type: 'h2', text: 'Rywalizacja, która motywuje'},
      {type: 'p', text: 'Każda ukończona runda daje punkty do rankingu aktywności klasy, a najlepsze czasy trafiają na listę rekordów. Uczeń widzi w swoim panelu historię gier i własne rekordy, więc może porównywać się przede wszystkim z samym sobą — a potem z kolegami.'},
      {type: 'img', src: '/portfolio-apps/school-hub.jpg', alt: 'Panel ucznia z rekordami i rankingiem klasy', caption: 'Panel ucznia: historia gier, rekordy i ranking klasy (dane demonstracyjne).', width: 1030, height: 625},
      {type: 'h2', text: 'Bezpieczeństwo dzieci na pierwszym miejscu'},
      {type: 'ul', items: [
        'Do klasy dołącza się kodem zaproszenia, a nowych klas i nauczycieli nie da się zarejestrować samodzielnie.',
        'W rankingu widać tylko imię lub pseudonim — aplikacja prosi, żeby nie wpisywać nazwiska.',
        'Ranking jest widoczny wyłącznie dla członków klasy, a w aplikacji nie ma reklam.',
        'Zapomniane hasło ustawia opiekun klasy. Sesja jest chroniona bezpiecznymi ciasteczkami.',
      ]},
      {type: 'h2', text: 'Co dalej?'},
      {type: 'p', text: 'Zakres gier dobieramy do tego, co klasa właśnie przerabia. Kolejnym krokiem może być agent AI, który na podstawie listy słówek lub lektury ułoży pytania, przeprowadzi próbny test i wskaże zagadnienia do powtórki.'},
      {type: 'cta', text: 'Szkoła, nauczyciel albo rodzic z pomysłem na własną aplikację?', href: '/brief/', label: 'Opowiedz o swoim pomyśle'},
    ],
  },
  {
    slug: 'zuforce-fit-dziennik-treningowy',
    title: 'ZuForce Fit — jak budujemy osobisty dziennik treningowy i żywieniowy | ZuForce',
    h1: 'ZuForce Fit: osobisty dziennik treningowy, który nabiera kształtów',
    description: 'Kulisy budowy ZuForce Fit: plany treningowe z kalendarzem, zapis serii i powtórzeń, demonstracje ćwiczeń, dziennik posiłków z makro i raporty postępów — w prywatnej aplikacji webowej.',
    excerpt: 'Plany treningowe w kalendarzu, zapis każdej serii, demonstracje ćwiczeń, dziennik posiłków i raporty postępów. Pokazujemy, jak rośnie ZuForce Fit.',
    published: '2026-12-17',
    updated: '2026-12-17',
    readingMinutes: 4,
    tag: 'Realizacje',
    cover: '/portfolio-apps/fit-training.jpg',
    body: [
      {type: 'p', text: 'ZuForce Fit zaczął się od planu treningowego jednej osoby i prostej potrzeby: mieć treningi, posiłki i postępy w jednym miejscu, na telefonie, bez reklam i bez oddawania danych do dużej aplikacji. Z tygodnia na tydzień aplikacja nabiera kształtów.'},
      {type: 'img', src: '/portfolio-apps/fit-training.jpg', alt: 'Ekran treningu w ZuForce Fit', caption: 'Każda seria ma swój zapis: ciężar, powtórzenia i notatka (dane demonstracyjne).', width: 1030, height: 625},
      {type: 'h2', text: 'Trening krok po kroku'},
      {type: 'ul', items: [
        'Plany treningowe całego ciała (FBW A/B) z trzema seriami, ćwiczeniami na ramiona, aerobami i deską na czas.',
        'Kalendarz, w którym widać zaplanowane i wykonane treningi dzień po dniu.',
        'Podczas ćwiczeń wpisujesz ciężar i faktyczną liczbę powtórzeń; aplikacja podpowiada wyniki z poprzedniego treningu.',
        'Demonstracje ćwiczeń na telefonie — widać, jak poprawnie wykonać ruch.',
        'Wspólna historia treningów siłowych i cardio — wpisy cardio można poprawiać.',
      ]},
      {type: 'h2', text: 'Posiłki bez liczenia od zera'},
      {type: 'p', text: 'Dziennik posiłków zapisuje kalorie i makroskładniki. Dania, które często wracają na talerz, dodasz ponownie jednym kliknięciem z szybkiej listy, zbudowanej z Twojej historii.'},
      {type: 'img', src: '/portfolio-apps/fit-food.jpg', alt: 'Dziennik posiłków w ZuForce Fit', caption: 'Dziennik posiłków z szybką listą ulubionych dań (dane demonstracyjne).', width: 1030, height: 625},
      {type: 'h2', text: 'Postępy na wykresie i w raporcie'},
      {type: 'p', text: 'Pomiary wagi i obwodów trafiają na wykres z wyborem zakresu czasu. Podsumowanie postępów można pobrać jako prywatny raport, a aplikacja pomaga je przeanalizować.'},
      {type: 'img', src: '/portfolio-apps/fit-weight.jpg', alt: 'Wykres postępów w ZuForce Fit', caption: 'Wykres pomiarów z wyborem zakresu czasu (dane demonstracyjne).', width: 1030, height: 625},
      {type: 'h2', text: 'Prywatność wbudowana w projekt'},
      {type: 'ul', items: [
        'Logowanie e-mailem i hasłem, bez publicznej rejestracji.',
        'Dane w prywatnej bazie danych, a reguły bezpieczeństwa (Row Level Security) pozwalają każdemu widzieć wyłącznie własne wpisy.',
        'Żadnych reklam i żadnego udostępniania danych na zewnątrz.',
      ]},
      {type: 'h2', text: 'Co może powstać dla Ciebie?'},
      {type: 'p', text: 'Na tym samym fundamencie możemy zbudować Twój zestaw ćwiczeń, dowolną liczbę serii i powtórzeń, a także agenta AI, który proponuje treningi, analizuje nawyki żywieniowe albo cyklicznie wysyła raporty — dla trenera personalnego, klubu albo siłowni.'},
      {type: 'cta', text: 'Trener lub klub z pomysłem na aplikację dla podopiecznych?', href: '/brief/', label: 'Porozmawiajmy o projekcie'},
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
