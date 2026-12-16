import {company} from './company';
import SiteFooter from './SiteFooter';
import SiteHeader from './SiteHeader';
import './legal.css';

// SZKIC polityki prywatności przygotowany na podstawie tego, jak działa zuforce.pl
// (formularze Netlify Forms, audyt przez Google PageSpeed Insights, hosting Netlify,
// film z serwera zewnętrznego, podglądy stron klientów w ramkach iframe).
// Przed publikacją treść powinna sprawdzić osoba znająca RODO.

const UPDATED = '16 grudnia 2026';

function Administrator() {
  const address = company.street ? [company.street, [company.postalCode, company.city].filter(Boolean).join(' ')].join(', ') : '';
  return <p>
    Administratorem danych osobowych jest {company.legalName || <mark>[UZUPEŁNIJ: pełna nazwa działalności z CEIDG]</mark>}
    {address ? <>, {address}</> : <>, <mark>[UZUPEŁNIJ: adres]</mark></>}
    {company.nip ? <>, NIP {company.nip}</> : <>, <mark>[UZUPEŁNIJ: NIP]</mark></>}
    {company.regon && <>, REGON {company.regon}</>}
    {' '}(dalej: „{company.brand}”, „my”). Kontakt w sprawach danych osobowych: <a href={'mailto:' + company.email}>{company.email}</a>, tel. <a href={company.phoneHref}>{company.phone}</a>.
  </p>;
}

export default function PrivacyPolicy() {
  return <div className="legal-page">
    <SiteHeader/>
    <main className="container legal-main" id="top">
      <h1>Polityka prywatności i plików cookies</h1>
      <p className="legal-updated">Ostatnia aktualizacja: {UPDATED}</p>

      <nav className="legal-toc" aria-label="Spis treści">
        <ol>
          <li><a href="#administrator">Administrator danych</a></li>
          <li><a href="#dane">Jakie dane przetwarzamy i po co</a></li>
          <li><a href="#odbiorcy">Komu przekazujemy dane</a></li>
          <li><a href="#czas">Jak długo przechowujemy dane</a></li>
          <li><a href="#prawa">Twoje prawa</a></li>
          <li><a href="#cookies">Pliki cookies i podobne technologie</a></li>
          <li><a href="#zmiany">Zmiany polityki</a></li>
        </ol>
      </nav>

      <section id="administrator">
        <h2>1. Administrator danych</h2>
        <Administrator/>
      </section>

      <section id="dane">
        <h2>2. Jakie dane przetwarzamy i po co</h2>
        <h3>Brief projektowy i formularz dla salonów beauty</h3>
        <p>Gdy wysyłasz formularz, przetwarzamy podane w nim dane: imię i nazwisko, adres e-mail, numer telefonu (jeśli go podasz), nazwę i branżę firmy, adres obecnej strony oraz odpowiedzi dotyczące projektu. Robimy to, aby odpowiedzieć na zapytanie i przygotować propozycję lub wycenę (art. 6 ust. 1 lit. b RODO – działania przed zawarciem umowy na Twoje żądanie) oraz aby prowadzić z Tobą korespondencję (art. 6 ust. 1 lit. f RODO – nasz prawnie uzasadniony interes). Podanie danych jest dobrowolne, ale bez danych kontaktowych nie możemy odpowiedzieć.</p>
        <h3>Kontakt e-mailowy i telefoniczny</h3>
        <p>Jeśli piszesz lub dzwonisz, przetwarzamy dane, które sam przekazujesz (np. adres e-mail, numer telefonu, treść wiadomości), aby odpowiedzieć i prowadzić rozmowę o projekcie (art. 6 ust. 1 lit. b i f RODO).</p>
        <h3>Darmowy audyt strony</h3>
        <p>Narzędzie na stronie /audyt przesyła wpisany adres strony WWW do usługi Google PageSpeed Insights, aby wykonać pomiar. Nie zapisujemy wyników audytu ani adresu po naszej stronie. Aby chronić usługę przed nadużyciami, nasz dostawca hostingu (Netlify) ogranicza liczbę zapytań z jednego adresu IP (art. 6 ust. 1 lit. f RODO – bezpieczeństwo usługi).</p>
        <h3>Realizacja umowy i rozliczenia</h3>
        <p>Jeśli zawrzemy umowę, przetwarzamy dane potrzebne do jej wykonania (art. 6 ust. 1 lit. b RODO) oraz do wystawienia faktur i prowadzenia księgowości (art. 6 ust. 1 lit. c RODO – obowiązek prawny).</p>
        <h3>Licznik odwiedzin</h3>
        <p>Na stronie głównej i w Strefie Nauki pokazujemy publiczny licznik odwiedzin. Aby jedna osoba nie była liczona wielokrotnie w ciągu dnia, serwer tworzy jednorazowy skrót (SHA-256) z daty, adresu IP, typu przeglądarki i tajnego klucza. Zapisujemy wyłącznie ten skrót — nie zapisujemy adresu IP ani nie umieszczamy niczego w Twojej przeglądarce. Skrót zmienia się każdego dnia, więc nie pozwala śledzić Cię między dniami ani zidentyfikować (art. 6 ust. 1 lit. f RODO – nasz prawnie uzasadniony interes w prowadzeniu statystyki odwiedzin).</p>
        <h3>Logi serwera</h3>
        <p>Jak każda strona internetowa, serwer hostingu automatycznie zapisuje techniczne informacje o odwiedzinach, m.in. adres IP, datę i godzinę, adres odwiedzanej podstrony i typ przeglądarki. Służą one bezpieczeństwu i poprawnemu działaniu strony (art. 6 ust. 1 lit. f RODO).</p>
      </section>

      <section id="odbiorcy">
        <h2>3. Komu przekazujemy dane</h2>
        <p>Nie sprzedajemy danych. Korzystamy z usług zaufanych dostawców, którzy przetwarzają dane w naszym imieniu:</p>
        <ul>
          <li><strong>Netlify, Inc.</strong> – hosting strony i odbiór formularzy (Netlify Forms),</li>
          <li><strong>Google</strong> – poczta e-mail oraz usługa PageSpeed Insights wykorzystywana w audycie,</li>
          <li><strong>Amazon Web Services (CloudFront)</strong> – serwer, z którego wyświetlany jest film i część obrazów na stronie głównej; przy ich pobieraniu przeglądarka przekazuje adres IP,</li>
          <li>biuro rachunkowe lub dostawca oprogramowania księgowego – jeśli zawrzemy umowę.</li>
        </ul>
        <p>Niektórzy z tych dostawców mają siedzibę w USA. Przekazanie danych odbywa się na podstawie decyzji Komisji Europejskiej stwierdzającej odpowiedni stopień ochrony (EU-U.S. Data Privacy Framework) lub standardowych klauzul umownych.</p>
        <p>W sekcji realizacji pokazujemy na żywo strony naszych klientów (w ramkach iframe). Po ich wczytaniu przeglądarka łączy się z serwerami tych stron, które przetwarzają dane według własnych zasad.</p>
      </section>

      <section id="czas">
        <h2>4. Jak długo przechowujemy dane</h2>
        <ul>
          <li>zapytania i briefy, po których nie zawarliśmy umowy – do 12 miesięcy od ostatniego kontaktu,</li>
          <li>dane związane z umową – przez czas jej wykonywania i do upływu okresu przedawnienia roszczeń,</li>
          <li>dokumenty księgowe – przez okres wymagany przepisami podatkowymi (zwykle 5 lat od końca roku podatkowego).</li>
        </ul>
      </section>

      <section id="prawa">
        <h2>5. Twoje prawa</h2>
        <p>Masz prawo do dostępu do swoich danych, ich sprostowania, usunięcia, ograniczenia przetwarzania i przenoszenia, a także prawo do wniesienia sprzeciwu wobec przetwarzania opartego na prawnie uzasadnionym interesie. Aby skorzystać z tych praw, napisz na <a href={'mailto:' + company.email}>{company.email}</a>. Masz też prawo wnieść skargę do Prezesa Urzędu Ochrony Danych Osobowych (ul. Stawki 2, 00-193 Warszawa, uodo.gov.pl).</p>
        <p>Nie podejmujemy decyzji opartych wyłącznie na zautomatyzowanym przetwarzaniu, w tym profilowaniu.</p>
      </section>

      <section id="cookies">
        <h2>6. Pliki cookies i podobne technologie</h2>
        <p>Strona zuforce.pl nie używa narzędzi analitycznych ani reklamowych i nie zapisuje marketingowych plików cookies. Korzystamy tylko z mechanizmów niezbędnych do działania strony:</p>
        <ul>
          <li><strong>sessionStorage</strong> – zapamiętanie, że animacja powitalna została już wyświetlona w bieżącej karcie przeglądarki (usuwane po zamknięciu karty),</li>
          <li>techniczne pliki cookies dostawcy hostingu, jeśli są potrzebne do bezpieczeństwa i dostarczenia strony.</li>
        </ul>
        <p>Osobne aplikacje działające pod adresami /fit i /nauka mają własne zasady logowania i przechowywania danych, o których informujemy w tych aplikacjach.</p>
        <p>Ustawienia plików cookies możesz zmienić w swojej przeglądarce. Jeśli w przyszłości dodamy narzędzia analityczne, zapytamy wcześniej o zgodę i zaktualizujemy tę politykę.</p>
      </section>

      <section id="zmiany">
        <h2>7. Zmiany polityki</h2>
        <p>Możemy aktualizować tę politykę, gdy zmienią się usługi lub przepisy. Aktualna wersja jest zawsze dostępna pod adresem <a href="/polityka-prywatnosci/">zuforce.pl/polityka-prywatnosci/</a>.</p>
      </section>
    </main>
    <SiteFooter/>
  </div>;
}
