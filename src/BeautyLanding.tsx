import { useState, type FormEvent } from 'react';
import {
  ArrowLeft, ArrowRight, ArrowUpRight, Check, CheckCircle2, ChevronDown,
  Heart, MapPin, Menu, MousePointer2, Phone, ShieldCheck, Sparkles,
  Smartphone, Star, WandSparkles, X
} from 'lucide-react';
import './beauty.css';

const projects = [
  {
    id: 'studio',
    label: 'Studio K',
    full: 'Studio K Fryzjer',
    descriptor: 'Strona dla salonu fryzjerskiego',
    detail: 'Wyrazista typografia, elegancki układ i prosta prezentacja usług.',
    screenshot: 'https://d2ol7oe51mr4n9.cloudfront.net/user_3KllUgA1BOFVg2HVHxrd3geMVxb/699fe9fa-727d-476b-a967-534304a88e44.png',
    url: 'https://studiokfryzjer.pl/',
    tags: ['Salon fryzjerski', 'Indywidualny projekt', 'Responsywny układ']
  },
  {
    id: 'ib',
    label: 'IB Brows',
    full: 'IB Brows & Lashes',
    descriptor: 'Strona dla studia brwi i rzęs',
    detail: 'Naturalna paleta, galeria realizacji, przejrzysta oferta i wygodny dostęp do rezerwacji Booksy.',
    screenshot: 'https://d2ol7oe51mr4n9.cloudfront.net/user_3KllUgA1BOFVg2HVHxrd3geMVxb/f16caf00-3d86-40da-9bcc-19a1ce550fee.png',
    url: 'https://ib-brows-lashes.netlify.app/',
    tags: ['Stylizacja brwi i rzęs', 'Galeria realizacji', 'Booksy']
  }
] as const;

const benefits = [
  { n: '01', icon: Heart, title: 'Pierwsze wrażenie, które pasuje do salonu',
    description: 'Twoja strona powinna oddawać atmosferę miejsca i jakość pracy — nie wyglądać jak przypadkowy szablon.' },
  { n: '02', icon: Smartphone, title: 'Wygoda przede wszystkim na telefonie',
    description: 'Klientka szybko poznaje usługi, ogląda efekty i znajduje możliwość kontaktu bez szukania po menu.' },
  { n: '03', icon: MousePointer2, title: 'Jasna droga do rezerwacji',
    description: 'Wyraźny przycisk kontaktu lub przejście do Booksy, jeśli korzystasz z takiego systemu.' },
  { n: '04', icon: Sparkles, title: 'Projekt z myślą o Twojej marce',
    description: 'Dobieramy układ, kolory i treści do charakteru salonu oraz materiałów, którymi dysponujesz.' }
];

const steps = [
  { number: '01', title: 'Poznajemy Twój salon', description: 'Rozmawiamy o usługach, klientkach i tym, co chcesz pokazać. Jeśli masz stronę, możemy rozpocząć od bezpłatnego audytu.' },
  { number: '02', title: 'Proponujemy kierunek', description: 'Ustalamy zakres, styl oraz orientacyjną cenę. Indywidualną koncepcję wizualną przygotowujemy po wstępnym poznaniu potrzeb.' },
  { number: '03', title: 'Projektujemy i publikujemy', description: 'Budujemy stronę, sprawdzamy wersję mobilną, dopracowujemy detale i pomagamy z uruchomieniem.' }
];

const faqs = [
  { question: 'Mam już stronę. Czy trzeba tworzyć ją od zera?',
    answer: 'Nie zawsze. Najpierw sprawdzamy, co działa i jakie są największe problemy. Czasem wystarczy modernizacja, a czasem korzystniej stworzyć nową stronę. Decyzję podejmujemy po poznaniu zakresu prac.' },
  { question: 'Czy można dodać rezerwacje przez Booksy?',
    answer: 'Tak. Możemy dodać widoczne przyciski kierujące do Twojego profilu Booksy lub innego dostępnego systemu rezerwacyjnego. Zakres integracji ustalamy indywidualnie.' },
  { question: 'Czy muszę mieć gotowe zdjęcia i treści?',
    answer: 'Nie musisz mieć wszystkiego na start. Wspólnie ustalimy, jakich materiałów potrzebujemy. Profesjonalne fotografie lub dodatkowe przygotowanie treści mogą wymagać osobnej wyceny.' },
  { question: 'Ile kosztuje strona dla salonu beauty?',
    answer: 'Podstawowy pakiet ZuForce START zaczyna się od 699 zł netto. Rozbudowane strony, indywidualna identyfikacja, większa liczba podstron lub integracje mogą kosztować więcej. Konkretny koszt podajemy po ustaleniu zakresu.' },
  { question: 'Czy pracujecie tylko w Chełmie?',
    answer: 'Nie. Jesteśmy związani z Chełmem i okolicami, ale projekty prowadzimy także zdalnie dla klientów z całej Polski.' }
];

type FormStatus = 'idle' | 'sending' | 'success' | 'error';

function ProjectBrowser({ project, eager = false, variant = '' }: {
  project: typeof projects[number]; eager?: boolean; variant?: string;
}) {
  return <div className={'beauty-browser ' + variant}>
    <div className="beauty-browser-bar">
      <div className="beauty-browser-dots" aria-hidden="true"><i/><i/><i/></div>
      <span>{new URL(project.url).hostname}</span>
      <ArrowUpRight size={13} aria-hidden="true"/>
    </div>
    <div className="beauty-browser-window">
      <img src={project.screenshot} alt={'Podgląd rzeczywistej realizacji ZuForce — ' + project.full}
        width={1600} height={900} loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : undefined} />
    </div>
  </div>;
}

function LeadForm() {
  const [status, setStatus] = useState<FormStatus>('idle');
  const [form, setForm] = useState({
    imie: '', email: '', firma: '', strona: '',
    zakres: 'Chcę nową stronę', telefon: '', wiadomosc: ''
  });

  const field = (name: keyof typeof form, value: string) => {
    setForm(previous => ({ ...previous, [name]: value }));
    if (status === 'error') setStatus('idle');
  };

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const element = event.currentTarget;
    if (!element.reportValidity() || status === 'sending') return;
    setStatus('sending');
    try {
      const payload = new URLSearchParams();
      payload.set('form-name', 'metamorfoza-beauty');
      payload.set('bot-field', '');
      for (const [key, value] of Object.entries(form)) payload.set(key, value.trim());
      payload.set('zgoda', 'Potwierdzono zgodę na kontakt w sprawie zapytania');
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: payload.toString()
      });
      if (!response.ok) throw new Error('Nie udało się wysłać formularza.');
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }

  return <div className="beauty-lead-panel">
    {status === 'success'
      ? <div className="beauty-lead-success" role="status">
        <CheckCircle2 size={44} strokeWidth={1.6}/>
        <h3>Dziękujemy za wiadomość!</h3>
        <p>Twoje zapytanie zostało wysłane. Zapoznamy się z nim i odezwiemy, aby porozmawiać o Twoim salonie.</p>
        <a href="/" className="beauty-link">Poznaj ZuForce <ArrowUpRight size={17}/></a>
      </div>
      : <form name="metamorfoza-beauty" onSubmit={submit} className="beauty-lead-form">
        <div className="beauty-form-heading">
          <span className="beauty-eyebrow">ZACZNIJMY OD ROZMOWY</span>
          <h3>Opowiedz nam<br/><em>o swoim salonie.</em></h3>
          <p>Wypełnienie zajmie około 2 minut. Zapytanie jest bezpłatne i niezobowiązujące.</p>
        </div>
        <div className="beauty-form-grid">
          <label className="beauty-field">Twoje imię *
            <input autoComplete="given-name" name="imie" type="text" maxLength={100}
              placeholder="Jak możemy się zwracać?" required value={form.imie}
              onChange={event => field('imie', event.target.value)}/>
          </label>
          <label className="beauty-field">Adres e-mail *
            <input autoComplete="email" name="email" type="email" maxLength={180}
              placeholder="twoj@email.pl" required value={form.email}
              onChange={event => field('email', event.target.value)}/>
          </label>
          <label className="beauty-field">Nazwa salonu *
            <input autoComplete="organization" name="firma" type="text" maxLength={160}
              placeholder="Nazwa Twojego miejsca" required value={form.firma}
              onChange={event => field('firma', event.target.value)}/>
          </label>
          <label className="beauty-field">Telefon (opcjonalnie)
            <input autoComplete="tel" name="telefon" type="tel" maxLength={35}
              placeholder="+48 ..." value={form.telefon}
              onChange={event => field('telefon', event.target.value)}/>
          </label>
          <label className="beauty-field beauty-field-wide">Adres obecnej strony (opcjonalnie)
            <input autoComplete="url" name="strona" type="text" inputMode="url" maxLength={400}
              placeholder="https://twojsalon.pl lub link do profilu" value={form.strona}
              onChange={event => field('strona', event.target.value)}/>
          </label>
          <label className="beauty-field beauty-field-wide">Czego potrzebujesz?
            <select name="zakres" value={form.zakres} onChange={event => field('zakres', event.target.value)}>
              <option>Chcę nową stronę</option>
              <option>Chcę odświeżyć obecną stronę</option>
              <option>Nie wiem, potrzebuję porady</option>
            </select>
          </label>
          <label className="beauty-field beauty-field-wide">Napisz kilka słów (opcjonalnie)
            <textarea name="wiadomosc" rows={3} maxLength={1800}
              placeholder="Czym wyróżnia się salon? Co jest dla Ciebie najważniejsze?"
              value={form.wiadomosc} onChange={event => field('wiadomosc', event.target.value)}/>
          </label>
        </div>
        <label className="beauty-form-consent">
          <input type="checkbox" name="zgoda" required/>
          <span>Wyrażam zgodę na kontakt w celu odpowiedzi na moje zapytanie. Dane wykorzystamy do obsługi zgłoszenia, zgodnie z <a href="/polityka-prywatnosci/" target="_blank" rel="noopener">polityką prywatności</a>. *</span>
        </label>
        <button className="beauty-submit" type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? 'Wysyłamy zapytanie…' : 'Poproś o indywidualną propozycję'}
          {status !== 'sending' && <ArrowUpRight size={19} aria-hidden="true"/>}
        </button>
        {status === 'error' && <p className="beauty-form-error" role="alert">
          Wysyłka się nie powiodła. Spróbuj ponownie lub napisz na
          {' '}<a href="mailto:sirbieska@gmail.com">sirbieska@gmail.com</a>.
        </p>}
        <p className="beauty-form-legal">Wysłanie formularza nie oznacza zamówienia usługi ani obowiązku zapłaty.</p>
      </form>}
  </div>;
}

export default function BeautyLanding() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [selected, setSelected] = useState<0 | 1>(0);
  const project = projects[selected];

  return <div className="beauty-page">
    <header className="beauty-header">
      <div className="beauty-container beauty-header-layout">
        <a className="beauty-logo" href="/" aria-label="ZuForce — strona główna">
          <img src="/logo.svg" width={1000} height={250} alt="ZuForce"/>
        </a>
        <nav className={mobileMenu ? 'beauty-nav beauty-nav-open' : 'beauty-nav'} aria-label="Menu strony dla salonów beauty">
          <a href="#korzysci" onClick={() => setMobileMenu(false)}>Dla Twojego salonu</a>
          <a href="#realizacje-beauty" onClick={() => setMobileMenu(false)}>Realizacje</a>
          <a href="#proces-beauty" onClick={() => setMobileMenu(false)}>Jak pracujemy</a>
          <a href="/audyt/" onClick={() => setMobileMenu(false)}>Darmowy audyt</a>
        </nav>
        <a className="beauty-header-cta" href="#kontakt-beauty">Porozmawiajmy <ArrowUpRight size={16}/></a>
        <button type="button" className="beauty-menu-toggle" onClick={() => setMobileMenu(value => !value)}
          aria-expanded={mobileMenu} aria-label={mobileMenu ? 'Zamknij menu' : 'Otwórz menu'}>
          {mobileMenu ? <X size={22}/> : <Menu size={22}/>}
        </button>
      </div>
    </header>

    <main>
      <section className="beauty-hero" id="poczatek">
        <div className="beauty-hero-texture" aria-hidden="true"/>
        <div className="beauty-container beauty-hero-layout">
          <div className="beauty-hero-copy">
            <div className="beauty-eyebrow"><span className="beauty-sparkle">✦</span> ZUFORCE / DLA SALONÓW BEAUTY</div>
            <h1>Piękno Twojego salonu<br/><em>zasługuje na</em><br/><span>piękną stronę.</span></h1>
            <p>Tworzysz miejsce, do którego klientki chcą wracać. My pomagamy pokazać jego charakter w internecie — estetycznie, wygodnie na telefonie i z prostą drogą do kontaktu lub rezerwacji.</p>
            <div className="beauty-hero-actions">
              <a href="#kontakt-beauty" className="beauty-btn beauty-btn-primary">Zobaczmy, co możemy stworzyć <ArrowUpRight size={18}/></a>
              <a href="/audyt/" className="beauty-btn beauty-btn-ghost">Sprawdź swoją stronę <ArrowRight size={18}/></a>
            </div>
            <div className="beauty-hero-footnotes">
              <span><Check size={15}/> Chełm i cała Polska</span>
              <span><Check size={15}/> Indywidualny projekt</span>
              <span><Check size={15}/> Bezpłatna konsultacja</span>
            </div>
          </div>
          <div className="beauty-hero-visual">
            <div className="beauty-hero-orbit beauty-hero-orbit-one" aria-hidden="true"/>
            <div className="beauty-hero-orbit beauty-hero-orbit-two" aria-hidden="true"/>
            <div className="beauty-hero-browser-wrap">
              <ProjectBrowser project={project} eager/>
              <div className="beauty-hero-floating">
                <span className="beauty-floating-asterisk" aria-hidden="true">✦</span>
                <span>Twoja marka.<br/><strong>Nowe spojrzenie.</strong></span>
              </div>
            </div>
            <div className="beauty-project-picker" role="group" aria-label="Wybierz realizację do podglądu">
              {projects.map((item, index) => <button type="button" key={item.id}
                className={selected === index ? 'beauty-project-tab active' : 'beauty-project-tab'}
                aria-pressed={selected === index} onClick={() => setSelected(index as 0 | 1)}>
                <span>{index === 0 ? '01' : '02'}</span> {item.label}
              </button>)}
            </div>
            <div className="beauty-real-work-note"><span className="beauty-live-dot"/> Podglądy prawdziwych realizacji ZuForce</div>
          </div>
        </div>
        <div className="beauty-hero-bottom">
          <div className="beauty-container beauty-hero-bottom-inner">
            <span>SALONY FRYZJERSKIE</span><span>STUDIA BRWI I RZĘS</span>
            <span>BARBERZY</span><span>SALONY KOSMETYCZNE</span>
          </div>
        </div>
      </section>

      <section className="beauty-section beauty-benefits" id="korzysci">
        <div className="beauty-container">
          <div className="beauty-section-top">
            <div><span className="beauty-eyebrow">01 / WIĘCEJ NIŻ WIZYTÓWKA</span>
              <h2>Twoja praca robi wrażenie.<br/><em>Strona też powinna.</em></h2></div>
            <p>Klientka może poznać Twój salon jeszcze przed pierwszą wizytą. Zadbajmy, żeby znalazła to, czego szuka — i poczuła atmosferę Twojej marki.</p>
          </div>
          <div className="beauty-benefit-grid">
            {benefits.map(item => <article className="beauty-benefit" key={item.n}>
              <div className="beauty-benefit-head"><span>{item.n} / 04</span><item.icon size={24} strokeWidth={1.4}/></div>
              <h3>{item.title}</h3><p>{item.description}</p>
              <span className="beauty-benefit-corner" aria-hidden="true">↗</span>
            </article>)}
          </div>
        </div>
      </section>

      <section className="beauty-section beauty-portfolio" id="realizacje-beauty">
        <div className="beauty-container">
          <div className="beauty-section-top">
            <div><span className="beauty-eyebrow">02 / PRAWDZIWE PROJEKTY</span>
              <h2>Nie pokazujemy obietnic.<br/><em>Pokazujemy realizacje.</em></h2></div>
            <p>Tak wyglądają strony stworzone przez ZuForce dla marek z branży beauty. Każda powstała z innym charakterem i innymi potrzebami.</p>
          </div>
          <div className="beauty-projects">
            {projects.map((item, index) => <article className={'beauty-case beauty-case-' + item.id} key={item.id}>
              <div className="beauty-case-preview">
                <div className="beauty-case-preview-head"><span>{index === 0 ? '01' : '02'} / REALIZACJA</span><Star size={18} strokeWidth={1.5} aria-hidden="true"/></div>
                <ProjectBrowser project={item}/>
              </div>
              <div className="beauty-case-info">
                <span className="beauty-case-kicker">ZUFORCE PROJECT / {item.label.toUpperCase()}</span>
                <h3>{item.full}</h3>
                <p className="beauty-case-descriptor">{item.descriptor}</p>
                <p>{item.detail}</p>
                <div className="beauty-case-tags">{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                <a href={item.url} target="_blank" rel="noopener noreferrer" className="beauty-case-link">
                  Zobacz stronę na żywo <ArrowUpRight size={19} aria-hidden="true"/>
                </a>
              </div>
            </article>)}
          </div>
          <p className="beauty-case-truth">Pokazujemy rzeczywiste strony wykonane przez ZuForce. Nie przedstawiamy ich jako porównań „przed i po” ani nie obiecujemy określonego wzrostu rezerwacji.</p>
        </div>
      </section>

      <section className="beauty-audit-band">
        <div className="beauty-container beauty-audit-layout">
          <div className="beauty-audit-graphic" aria-hidden="true">
            <div className="beauty-audit-score"><span>ŚWIADECTWO STRONY</span><strong>?</strong><small>JAKĄ OCENĘ DOSTANIE TWOJA?</small></div>
            <div className="beauty-audit-stars">✦ ✦ ✦</div>
          </div>
          <div>
            <span className="beauty-eyebrow">JUŻ MASZ STRONĘ WWW?</span>
            <h2>Sprawdź, co można<br/><em>zrobić lepiej.</em></h2>
            <p>Wpisz adres witryny do bezpłatnego audytu ZuForce. Poznaj pomiary szybkości, dostępności i SEO oraz orientacyjne koszty technicznych poprawek.</p>
            <a href="/audyt/" className="beauty-btn beauty-btn-light">Uruchom darmowy audyt <ArrowUpRight size={19}/></a>
            <small>Raport techniczny oparty na Google Lighthouse. Nie zastępuje indywidualnej oceny wyglądu i wizerunku salonu.</small>
          </div>
        </div>
      </section>

      <section className="beauty-section beauty-process" id="proces-beauty">
        <div className="beauty-container beauty-process-layout">
          <div className="beauty-process-intro">
            <span className="beauty-eyebrow">03 / WSPÓŁPRACA</span>
            <h2>Od pierwszej rozmowy<br/><em>do efektu „wow”.</em></h2>
            <p>Nie musisz wiedzieć, czym jest hosting, SEO czy responsywność. Wyjaśniamy proces prostym językiem i wspólnie ustalamy kolejne kroki.</p>
            <a className="beauty-text-link" href="#kontakt-beauty">Opowiedz o swoim pomyśle <ArrowUpRight size={18}/></a>
          </div>
          <div className="beauty-process-steps">
            {steps.map(step => <div className="beauty-step" key={step.number}>
              <span className="beauty-step-no">{step.number}</span>
              <div><h3>{step.title}</h3><p>{step.description}</p></div>
              <ArrowUpRight size={21} aria-hidden="true"/>
            </div>)}
          </div>
        </div>
      </section>

      <section className="beauty-faq beauty-section" id="faq-beauty">
        <div className="beauty-container beauty-faq-layout">
          <div>
            <span className="beauty-eyebrow">04 / WARTO WIEDZIEĆ</span>
            <h2>Masz pytania?<br/><em>To normalne.</em></h2>
            <p>Odpowiadamy na te, które słyszymy najczęściej przed rozpoczęciem współpracy.</p>
          </div>
          <div className="beauty-faq-items">
            {faqs.map((item, i) => <details key={item.question} className="beauty-faq-item" open={i === 0}>
              <summary><span>{item.question}</span><ChevronDown size={20} aria-hidden="true"/></summary>
              <p>{item.answer}</p>
            </details>)}
          </div>
        </div>
      </section>

      <section className="beauty-contact-section" id="kontakt-beauty">
        <div className="beauty-container beauty-contact-layout">
          <div className="beauty-contact-copy">
            <span className="beauty-eyebrow">05 / TWOJA METAMORFOZA WWW</span>
            <h2>Zróbmy z Twojej strony<br/><em>prawdziwą wizytówkę salonu.</em></h2>
            <p>Opowiedz nam, co prowadzisz i czego potrzebujesz. Doradzimy, czy warto stworzyć nową stronę, czy poprawić obecną. Bez zobowiązań.</p>
            <div className="beauty-contact-points">
              <span><ShieldCheck size={20}/> Bezpłatne pierwsze zapytanie</span>
              <span><WandSparkles size={20}/> Indywidualny kierunek projektu</span>
              <span><MapPin size={20}/> Chełm, okolice i cała Polska</span>
            </div>
            <div className="beauty-contact-alt">
              <span>Wolisz najpierw porozmawiać?</span>
              <a href="tel:+48724666366"><Phone size={18}/> +48 724 666 366</a>
            </div>
          </div>
          <LeadForm/>
        </div>
      </section>
    </main>

    <footer className="beauty-footer">
      <div className="beauty-container beauty-footer-top">
        <a href="/" aria-label="ZuForce — strona główna"><img src="/logo.svg" alt="ZuForce" width={1000} height={250}/></a>
        <p>Strony internetowe z charakterem.<br/>Dla marek, które chcą robić dobre pierwsze wrażenie.</p>
        <a href="#poczatek" className="beauty-footer-toplink">Do góry ↑</a>
      </div>
      <div className="beauty-container beauty-footer-bottom">
        <span>© {new Date().getFullYear()} ZuForce · Chełm / cała Polska</span>
        <div><a href="/">Strona główna</a><a href="/audyt/">Audyt WWW</a><a href="/brief/">Brief</a><a href="mailto:sirbieska@gmail.com">Kontakt</a><a href="/polityka-prywatnosci/">Polityka prywatności</a></div>
      </div>
    </footer>
    <a className="beauty-floating-back" href="/" title="Wróć na stronę ZuForce" aria-label="Wróć na stronę główną ZuForce">
      <ArrowLeft size={18}/>
    </a>
  </div>;
}
