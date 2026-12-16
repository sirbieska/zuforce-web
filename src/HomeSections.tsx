import {useEffect, useState, type FormEvent} from 'react';
import {ArrowRight, ArrowUpRight, CheckCircle2, Send, Star} from 'lucide-react';
import {cases} from './cases';
import {company} from './company';
import {googleProfileUrl, reviews} from './reviews';

const studioK = cases.find(c => c.slug === 'studio-k-fryzjer')!;
const ib = cases.find(c => c.slug === 'ib-brows-lashes')!;

// Liczby pochodzą z Google Search Console klientów (patrz src/cases.ts) i z Profilu Firmy w Google.
export function ResultsBand() {
  const tiles = [
    {value: '3,59 tys.', label: 'wyświetleń w Google w 3 miesiące', who: 'Studio K Fryzjer', href: `/realizacje/${studioK.slug}/`},
    {value: '3,6', label: 'średnia pozycja w wynikach Google', who: 'Studio K Fryzjer', href: `/realizacje/${studioK.slug}/`},
    {value: '124', label: 'wejścia z wyszukiwarki w 3 miesiące', who: 'Studio K Fryzjer', href: `/realizacje/${studioK.slug}/`},
    {value: '9,2%', label: 'klikalność w Google nowej domeny', who: 'IB Brows & Lashes', href: `/realizacje/${ib.slug}/`},
    {value: '2 klasy', label: 'trzecie ćwiczą do sprawdzianów w naszych grach', who: 'ZuForce Nauka', href: '/blog/zuforce-nauka-gry-edukacyjne-dla-klasy/'},
    {value: '5,0 ★', label: 'ocena ZuForce w Google — same piątki', who: 'Opinie klientów', href: googleProfileUrl},
  ];
  return <section className="zf-light zf-results" aria-labelledby="results-title">
    <div className="container">
      <div className="zf-section-head">
        <div><p className="zf-kicker">EFEKTY DLA KLIENTÓW</p><h2 id="results-title" className="zf-h2">Liczby, nie obietnice.</h2></div>
        <p>Prawdziwe dane z Google Search Console naszych klientów i z naszego profilu w Google. Strony, które budujemy, pracują — klienci je znajdują.</p>
      </div>
      <div className="zf-stats">
        {tiles.map(t => <a className="zf-stat" key={t.label} href={t.href} {...(t.href.startsWith('http') ? {target: '_blank', rel: 'noopener noreferrer'} : {})}>
          <strong>{t.value}</strong><span>{t.label}</span><small>{t.who} <ArrowUpRight size={13} aria-hidden="true"/></small>
        </a>)}
      </div>
      <p className="zf-source">Źródło: Google Search Console klientów (październik–grudzień 2026) i Profil Firmy w Google ZuForce.</p>
    </div>
  </section>;
}

export function BeforeAfter() {
  const rows = [
    ['Klient szuka usługi w Google — i trafia do konkurencji', 'Twoja firma wysoko w wynikach — jak Studio K (średnio 3,6. pozycja)'],
    ['„Czy macie wolny termin?” — telefon w trakcie pracy', 'Rezerwacja online, np. przez Booksy, o każdej porze'],
    ['Profil na Facebooku zamiast strony', 'Własna domena i profesjonalna wizytówka'],
    ['Strona, która na telefonie ładuje się wieki', 'Lekka, szybka strona dopracowana pod telefon'],
    ['Szablon jak u wszystkich', 'Autorski projekt, który zapada w pamięć'],
  ];
  return <section className="zf-light zf-before-after" aria-labelledby="ba-title">
    <div className="container">
      <p className="zf-kicker">PRZED I PO</p>
      <h2 id="ba-title" className="zf-h2">Co zmienia dobra strona.</h2>
      <div className="zf-ba-table" role="table" aria-label="Porównanie przed i po">
        <div className="zf-ba-row zf-ba-head" role="row"><span role="columnheader">Dziś</span><span role="columnheader">Ze stroną ZuForce</span></div>
        {rows.map(([before, after]) => <div className="zf-ba-row" role="row" key={before}><span role="cell">{before}</span><span role="cell"><ArrowRight size={16} aria-hidden="true"/> {after}</span></div>)}
      </div>
    </div>
  </section>;
}

export function ThreeSteps() {
  const steps = [
    {n: '1', title: 'Opowiedz o firmie', text: 'Wypełnij krótki brief (5–10 minut) albo zadzwoń. Bez zobowiązań.', href: '/brief/', link: 'Wypełnij brief'},
    {n: '2', title: 'Zobacz projekt', text: 'Przygotowuję projekt, pokazuję postępy i nanoszę Twoje poprawki.'},
    {n: '3', title: 'Strona działa', text: 'Publikacja pod Twoją domeną, podstawy SEO i opieka po starcie — zwykle w tydzień.'},
  ];
  return <section id="proces" className="section zf-three" aria-labelledby="steps-title">
    <div className="container">
      <p className="zf-kicker">JAK PRACUJEMY</p>
      <h2 id="steps-title" className="zf-h2">Start w trzech krokach.</h2>
      <ol className="zf-steps zf-steps-3">
        {steps.map(s => <li className="zf-step" key={s.n}><span className="zf-step-num">{s.n}</span><h3>{s.title}</h3><p>{s.text}</p>{s.href && <a className="zf-link" href={s.href}>{s.link} <ArrowUpRight size={15} aria-hidden="true"/></a>}</li>)}
      </ol>
    </div>
  </section>;
}

export function Reviews() {
  return <section className="zf-light zf-reviews" aria-labelledby="reviews-title">
    <div className="container">
      <div className="zf-section-head">
        <div><p className="zf-kicker">OPINIE Z GOOGLE</p><h2 id="reviews-title" className="zf-h2">Co mówią klienci.</h2></div>
        <a className="zf-btn zf-btn-dark" href={googleProfileUrl} target="_blank" rel="noopener noreferrer">Zobacz opinie w Google <ArrowUpRight size={16} aria-hidden="true"/></a>
      </div>
      <div className="zf-grid zf-grid-2">
        {reviews.map(r => <figure className="zf-quote" key={r.author}>
          <div className="zf-stars" aria-label={`Ocena ${r.rating} na 5`}>{Array.from({length: r.rating}, (_, i) => <Star key={i} size={18} fill="currentColor" aria-hidden="true"/>)}</div>
          <blockquote>„{r.text}”</blockquote>
          <figcaption><strong>{r.author}</strong><span>opinia w Google</span></figcaption>
        </figure>)}
      </div>
    </div>
  </section>;
}

const appShots = [
  {src: '/portfolio-apps/school-game.jpg', alt: 'ZuForce Nauka — wyścig z tabliczką mnożenia', label: 'Nauka · wyścig z mnożeniem'},
  {src: '/portfolio-apps/school-english.jpg', alt: 'ZuForce Nauka — próbny test z angielskiego', label: 'Nauka · angielski przed sprawdzianem'},
  {src: '/portfolio-apps/school-hub.jpg', alt: 'ZuForce Nauka — panel ucznia i ranking klasy', label: 'Nauka · rekordy i ranking klasy'},
  {src: '/portfolio-apps/school-login.jpg', alt: 'ZuForce Nauka — ekran logowania', label: 'Nauka · konto ucznia'},
  {src: '/portfolio-apps/mikolajki-kolo.jpg', alt: 'Mikołajkowe koło — losowanie prezentów dla klasy', label: 'Mikołajkowe koło · zagraj za darmo'},
  {src: '/portfolio-apps/fit-food.jpg', alt: 'ZuForce Fit — dziennik posiłków', label: 'Fit · dziennik posiłków'},
  {src: '/portfolio-apps/fit-weight.jpg', alt: 'ZuForce Fit — wykres postępów', label: 'Fit · AI analizuje postępy'},
];

export function AppGallery() {
  return <div className="zf-gallery" aria-label="Ekrany aplikacji ZuForce Nauka i ZuForce Fit">
    <div className="zf-gallery-track">
      {appShots.map(s => <figure key={s.src}><img src={s.src} alt={s.alt} width={1030} height={625} loading="lazy"/><figcaption>{s.label}</figcaption></figure>)}
    </div>
    <p className="zf-source">Zrzuty z aplikacji, dane demonstracyjne.</p>
  </div>;
}

export function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle');
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('sending');
    const data = new FormData(e.currentTarget);
    const body = new URLSearchParams();
    body.set('form-name', 'kontakt');
    for (const [k, v] of data.entries()) body.set(k, String(v));
    try {
      const res = await fetch('/', {method: 'POST', headers: {'Content-Type': 'application/x-www-form-urlencoded'}, body: body.toString()});
      if (!res.ok) throw new Error();
      setStatus('ok');
    } catch { setStatus('error'); }
  }
  if (status === 'ok') return <div className="zf-form zf-form-ok" role="status"><CheckCircle2 size={28} aria-hidden="true"/><p>Dziękujemy! Wiadomość dotarła — odezwiemy się najszybciej, jak to możliwe.</p></div>;
  return <form className="zf-form" name="kontakt" onSubmit={submit}>
    <input type="hidden" name="bot-field"/>
    <div className="zf-form-row">
      <label>Imię<input name="imie" required autoComplete="name"/></label>
      <label>E-mail<input name="email" type="email" required autoComplete="email"/></label>
    </div>
    <label>Firma lub strona (opcjonalnie)<input name="firma" autoComplete="organization"/></label>
    <label>W czym możemy pomóc?<textarea name="wiadomosc" rows={4} required/></label>
    <label className="zf-consent"><input type="checkbox" name="zgoda" value="tak" required/> <span>Wyrażam zgodę na kontakt w sprawie zapytania, zgodnie z <a href="/polityka-prywatnosci/" target="_blank" rel="noopener">polityką prywatności</a>.</span></label>
    <button className="zf-btn zf-btn-primary" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Wysyłanie…' : 'Wyślij wiadomość'} <Send size={16} aria-hidden="true"/></button>
    {status === 'error' && <p className="zf-form-error" role="alert">Nie udało się wysłać. Napisz na <a href={'mailto:' + company.email}>{company.email}</a> lub zadzwoń: <a href={company.phoneHref}>{company.phone}</a>.</p>}
  </form>;
}

// Licznik odwiedzin strony głównej (patrz netlify/functions/licznik.mjs).
export function VisitCounter() {
  const [visits, setVisits] = useState<number | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    fetch('/api/licznik?strona=zuforce', {method: 'POST', credentials: 'omit'})
      .then(r => r.ok ? r.json() : Promise.reject())
      .then(d => typeof d.visits === 'number' ? setVisits(d.visits) : setFailed(true))
      .catch(() => setFailed(true));
  }, []);
  if (failed) return null;
  return <p className="zf-visits" role="status" aria-live="polite">
    <span className="zf-visits-dot" aria-hidden="true"/>
    <strong>{visits === null ? '…' : new Intl.NumberFormat('pl-PL').format(visits)}</strong>
    <span>odwiedzin strony ZuForce</span>
  </p>;
}
