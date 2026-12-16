import {auditFaq} from './auditContent';
import './landing.css';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  ArrowLeft, ArrowRight, ArrowUpRight, BadgeCheck, BarChart3, CheckCircle2,
  ChevronDown, ClipboardList, ExternalLink, FileText, Globe2, LoaderCircle,
  RefreshCw, Search, ShieldCheck, Sparkles, Smartphone, TriangleAlert,
} from 'lucide-react';
import {
  auditCategories, createExampleReport, fromPageSpeed, gradeLabel, money, normalizeAuditUrl,
  type AuditReport, type Finding, type FixGroup,
} from './auditEngine';

type PricingMode = 'freelancer' | 'agencja';
type AuditState = 'idle' | 'loading' | 'ready' | 'error';

const groupNames: Record<FixGroup, string> = {
  speed: 'Prędkość', mobile: 'Telefon', seo: 'Google',
  security: 'Bezpieczeństwo', accessibility: 'Dostępność',
  images: 'Zdjęcia', technical: 'Technologia',
};

function bounds(findings: Finding[], mode: PricingMode) {
  const grouped = new Map<FixGroup, { low: number; high: number }>();
  findings.forEach(item => {
    const previous = grouped.get(item.group);
    grouped.set(item.group, {
      low: Math.max(previous?.low ?? 0, item.low),
      high: Math.max(previous?.high ?? 0, item.high),
    });
  });
  const factor = mode === 'agencja' ? 1.7 : 1;
  const round = (num: number) => Math.round(num / 50) * 50;
  return {
    low: round([...grouped.values()].reduce((sum, item) => sum + item.low, 0) * factor),
    high: round([...grouped.values()].reduce((sum, item) => sum + item.high, 0) * factor),
    count: grouped.size,
  };
}

function scoreTone(score: number | null) {
  if (score === null) return 'unknown';
  if (score >= 90) return 'great';
  if (score >= 50) return 'middle';
  return 'poor';
}

function ScoreCard({ score, label, subtitle }: { score: number | null; label: string; subtitle: string }) {
  return (
    <div className={'audit-score-card audit-tone-' + scoreTone(score)}>
      <div className="audit-score-value">{score ?? '—'}<span>/100</span></div>
      <div className="audit-score-progress" aria-hidden="true"><span style={{ width: (score ?? 0) + '%' }} /></div>
      <h3>{label}</h3><p>{subtitle}</p>
    </div>
  );
}

function FindingCard({ item, mode }: { item: Finding; mode: PricingMode }) {
  const factor = mode === 'agencja' ? 1.7 : 1;
  return (
    <article className="audit-finding">
      <div className="audit-finding-head">
        <span className={'audit-priority audit-priority-' + item.priority}>
          {item.priority === 'wysoki' ? 'WAŻNE' : 'WARTO POPRAWIĆ'}
        </span>
        <span className="audit-finding-area">{groupNames[item.group]}</span>
      </div>
      <h3>{item.title}</h3>
      <p>{item.why}</p>
      <div className="audit-finding-action"><CheckCircle2 size={17} aria-hidden="true"/><span>{item.suggestion}</span></div>
      <div className="audit-finding-bottom">
        <small>{item.evidence}</small>
        <strong>{money(item.low * factor)} – {money(item.high * factor)}</strong>
      </div>
    </article>
  );
}

export default function AuditPage() {
  const [input, setInput] = useState('');
  const [state, setState] = useState<AuditState>('idle');
  const [error, setError] = useState('');
  const [report, setReport] = useState<AuditReport | null>(null);
  const [pricing, setPricing] = useState<PricingMode>('freelancer');
  const [detailsOpen, setDetailsOpen] = useState(false);
  const controller = useRef<AbortController | null>(null);
  const resultsRef = useRef<HTMLElement>(null);


  useEffect(() => {
    if (state === 'ready') {
      const frame = requestAnimationFrame(() => resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
      return () => cancelAnimationFrame(frame);
    }
  }, [state, report]);

  async function startAudit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    let target: string;
    try {
      target = normalizeAuditUrl(input);
    } catch {
      setError('Podaj poprawny adres publicznej strony, np. https://twojafirma.pl.');
      setState('error');
      return;
    }
    controller.current?.abort();
    const abort = new AbortController();
    controller.current = abort;
    const timeout = window.setTimeout(() => abort.abort(), 65000);
    setState('loading');
    setReport(null);
    setError('');
    try {
      // The public browser calls only our own Netlify function, never Google with a key.
      const endpoint = new URL('/api/audyt', window.location.origin);
      endpoint.searchParams.set('url', target);
      const response = await fetch(endpoint.toString(), { signal: abort.signal });
      const payload: unknown = await response.json().catch(() => null);
      if (!response.ok) {
        const serverError = payload && typeof payload === 'object' && 'error' in payload
          ? (payload as { error?: { code?: string; message?: string } }).error : undefined;
        const errorCode = serverError?.code;
        if (errorCode === 'NOT_CONFIGURED') {
          throw new Error('Skanowanie jest jeszcze konfigurowane. Administrator ZuForce musi dodać klucz API Google w Netlify.');
        }
        if (errorCode === 'GOOGLE_PERMISSION') {
          throw new Error('Google odrzucił klucz API. Trzeba zweryfikować jego uprawnienia i ograniczenia w Google Cloud.');
        }
        if (errorCode === 'GOOGLE_QUOTA') {
          throw new Error('Limit pomiarów Google został osiągnięty. Spróbuj ponownie później.');
        }
        if (response.status === 429) {
          throw new Error('Zbyt wiele skanów z Twojego połączenia w krótkim czasie. Poczekaj minutę i spróbuj ponownie.');
        }
        if (serverError?.message) throw new Error(serverError.message);
        if (response.status === 404) {
          throw new Error('Usługa audytu nie została jeszcze wdrożona. Spróbuj ponownie po aktualizacji ZuForce.');
        }
        throw new Error('Nie udało się uruchomić pomiaru. Spróbuj ponownie później.');
      }
      const json = payload;
      const result = fromPageSpeed(json, target);
      setReport(result);
      setPricing('freelancer');
      setDetailsOpen(false);
      setState('ready');
    } catch (cause) {
      if (abort.signal.aborted && controller.current !== abort) return;
      const message = abort.signal.aborted
        ? 'Pomiar trwał zbyt długo. Spróbuj ponownie lub zobacz przykład raportu.'
        : cause instanceof Error ? cause.message : 'Nie udało się wykonać pomiaru.';
      setError(message);
      setState('error');
    } finally {
      window.clearTimeout(timeout);
      if (controller.current === abort) controller.current = null;
    }
  }

  function showExample() {
    controller.current?.abort();
    controller.current = null;
    setReport(createExampleReport());
    setPricing('freelancer');
    setDetailsOpen(false);
    setError('');
    setState('ready');
  }

  function resetReport() {
    controller.current?.abort();
    controller.current = null;
    setState('idle');
    setReport(null);
    setError('');
  }

  const prices = report ? bounds(report.findings, pricing) : null;
  const score = report?.overall ?? null;
  const briefUrl = report && !report.demo
    ? '/brief/?audyt=' + encodeURIComponent(report.url) + '&wynik=' + encodeURIComponent(String(report.overall ?? ''))
    : '/brief/';

  return (
    <div className="audit-page">
      <header className="audit-topbar">
        <div className="container audit-topbar-inner">
          <a href="/" aria-label="ZuForce — wróć na stronę główną" className="audit-logo"><img src="/logo.svg" alt="ZuForce"/></a>
          <div className="audit-topbar-right">
            <span className="audit-topbar-tool"><span aria-hidden="true"/> BEZPŁATNE NARZĘDZIE</span>
            <a href="/" className="audit-back"><ArrowLeft size={17} aria-hidden="true"/> <span>Wróć do ZuForce</span></a>
          </div>
        </div>
      </header>

      <main>
        <section className="audit-hero" id="poczatek">
          <div className="audit-hero-grid" aria-hidden="true"/>
          <div className="audit-hero-orbit" aria-hidden="true"><span/><span/></div>
          <div className="container audit-hero-layout">
            <div className="audit-hero-copy">
              <span className="audit-eyebrow"><Sparkles size={15} aria-hidden="true"/> ZUFORCE / ANALIZA TWOJEJ STRONY</span>
              <h1>Jaką ocenę dostałaby <span>Twoja strona?</span></h1>
              <p>Twoja witryna reprezentuje firmę przez całą dobę. Sprawdź, jak wypada na telefonach, jak szybko się ładuje i czy łatwo ją znaleźć w Google. Bez technicznego żargonu.</p>
              <form className="audit-search" onSubmit={startAudit}>
                <label htmlFor="audyt-url">Adres strony internetowej</label>
                <div className="audit-search-field">
                  <Globe2 size={21} aria-hidden="true"/>
                  <input id="audyt-url" type="text" inputMode="url" autoCapitalize="off" autoCorrect="off"
                    autoComplete="url" spellCheck={false} placeholder="https://twojafirma.pl"
                    value={input} onChange={event => setInput(event.target.value)} disabled={state === 'loading'} required/>
                  <button type="submit" disabled={state === 'loading'}>
                    {state === 'loading' ? <LoaderCircle className="audit-spin" size={17} aria-hidden="true"/> : <Search size={17} aria-hidden="true"/>}
                    {state === 'loading' ? 'Sprawdzanie...' : 'Oceń stronę'}
                  </button>
                </div>
              </form>
              <div className="audit-sample-line">
                <span>Nie masz adresu pod ręką?</span>
                <button type="button" onClick={showExample}>Zobacz przykładowy raport <ArrowRight size={16} aria-hidden="true"/></button>
              </div>
              {state === 'error' && <div className="audit-error" role="alert"><TriangleAlert size={18} aria-hidden="true"/><span>{error}</span></div>}
              {state === 'loading' && <div className="audit-loader" role="status" aria-live="polite">
                <LoaderCircle className="audit-spin" size={19} aria-hidden="true"/>
                <span>Google analizuje wersję mobilną strony. To może potrwać kilkadziesiąt sekund…</span>
              </div>}
              <p className="audit-privacy-note">ZuForce przekazuje wyłącznie wpisany adres do Google PageSpeed Insights przez funkcję Netlify. Klucz API pozostaje na serwerze. Analizujemy tylko publiczne strony.</p>
            </div>
            <div className="audit-hero-preview" aria-label="Ilustracja przykładowego świadectwa strony">
              <div className="audit-paper-glow" aria-hidden="true"/>
              <div className="audit-paper">
                <div className="audit-paper-upper"><span>ŚWIADECTWO STRONY</span><span>№ 001 / ZUFORCE</span></div>
                <div className="audit-paper-symbol"><img src="/mark.svg" alt=""/></div>
                <div className="audit-paper-title">Twoja firma zasługuje<br/>na lepszy internet.</div>
                <div className="audit-paper-rule"/>
                <div className="audit-paper-sub">Przykładowe obszary, które sprawdzamy:</div>
                <div className="audit-paper-row"><span>01</span><strong>Szybkość strony</strong><i>●●●●○</i></div>
                <div className="audit-paper-row"><span>02</span><strong>Widoczność w Google</strong><i>●●●○○</i></div>
                <div className="audit-paper-row"><span>03</span><strong>Wygoda na telefonie</strong><i>●●●●○</i></div>
                <div className="audit-paper-foot"><span>PROSTYM JĘZYKIEM</span><span>BEZ ZOBOWIĄZAŃ ↗</span></div>
              </div>
              <div className="audit-hero-stamp"><BadgeCheck size={17} aria-hidden="true"/> DANE GOOGLE LIGHTHOUSE</div>
            </div>
          </div>
          <div className="container audit-trustrow" aria-label="Zalety audytu">
            <span><ShieldCheck size={17} aria-hidden="true"/> Prawdziwe pomiary techniczne</span>
            <span><Smartphone size={17} aria-hidden="true"/> Analiza telefonu</span>
            <span><ClipboardList size={17} aria-hidden="true"/> Konkretne rekomendacje</span>
          </div>
        </section>

        {report && state === 'ready' && (
          <section className="audit-report-section" id="wynik-audytu" ref={resultsRef} aria-labelledby="audit-report-heading">
            <div className="container">
              <div className="audit-report-heading">
                <div>
                  <span className="audit-report-eyebrow">{report.demo ? 'PRZYKŁADOWY RAPORT / DEMO' : 'TWÓJ RAPORT / GOOGLE LIGHTHOUSE'}</span>
                  <h2 id="audit-report-heading">{report.demo ? 'Tak wygląda raport.' : 'Sprawdziliśmy Twoją stronę.'}</h2>
                  <p>{report.demo ? 'Poniższe oceny i problemy są wymyślone. Nie dotyczą realnej firmy.' : 'Wyniki pomiaru mobilnego, zebrane przez Google Lighthouse.'}</p>
                  <a href={report.url} target="_blank" rel="noopener noreferrer" className="audit-report-link">
                    {report.demo ? 'Adres przykładowy: salon-przyklad.pl' : new URL(report.url).hostname}
                    {!report.demo && <ExternalLink size={15} aria-hidden="true"/>}
                  </a>
                </div>
                <div className="audit-report-actions">
                  <button type="button" onClick={() => { setDetailsOpen(true); window.setTimeout(() => window.print(), 100); }}><FileText size={17} aria-hidden="true"/> Zapisz jako PDF</button>
                  <button type="button" onClick={resetReport}><RefreshCw size={17} aria-hidden="true"/> Nowy audyt</button>
                </div>
              </div>
              {report.demo && <div className="audit-demo-banner"><TriangleAlert size={18} aria-hidden="true"/> <strong>To demonstracja.</strong> Wynik, uwagi i ceny są przykładowe — kliknij „Nowy audyt”, by sprawdzić rzeczywistą stronę.</div>}
              <div className="audit-results-overview">
                <div className={'audit-main-grade audit-tone-' + scoreTone(score)}>
                  <div className="audit-main-grade-title">ŚWIADECTWO STRONY</div>
                  <div className="audit-main-grade-number">{report.grade ?? '—'}<span> / 6</span></div>
                  <h3>{gradeLabel(report.grade)}</h3>
                  <p>Ocena poglądowa złożona z 4 kategorii Google Lighthouse.</p>
                  <div className="audit-overall">{score ?? '—'} / 100 pkt</div>
                </div>
                <div className="audit-scores">
                  {auditCategories.map(category =>
                    <ScoreCard key={category.key} score={report.scores[category.key]}
                      label={category.title} subtitle={category.subtitle}/>)}
                </div>
              </div>
              <div className="audit-report-disclaimer">
                <BarChart3 size={18} aria-hidden="true"/>
                <p>Ocena 1–6 i wynik ogólny to <strong>uproszczona skala ZuForce</strong> obliczona z wyników Lighthouse (30% szybkość, 20% wygoda, 20% technologia, 30% SEO). Nie jest to ocena estetyki, jakości usług firmy ani zgodności z RODO.</p>
              </div>

              <div className="audit-report-columns">
                <div className="audit-report-problems">
                  <div className="audit-report-section-header">
                    <span className="audit-section-index">01 / WYNIKI ANALIZY</span>
                    <h2>{report.findings.length ? 'Co warto poprawić?' : 'Nie wykryliśmy typowych błędów.'}</h2>
                    <p>{report.findings.length
                      ? 'Oto konkretne sygnały wykryte w teście — wyjaśniamy je bez technicznego żargonu.'
                      : 'Wybrane testy techniczne wypadły dobrze. Pełna ocena wizualna i biznesowa wymaga dodatkowego przeglądu.'}</p>
                  </div>
                  <div className="audit-findings">
                    {report.findings.slice(0, detailsOpen ? undefined : 4).map(item =>
                      <FindingCard key={item.id} item={item} mode={pricing}/>)}
                  </div>
                  {report.findings.length > 4 && <button className="audit-show-more" type="button" onClick={() => setDetailsOpen(value => !value)}>
                    {detailsOpen ? 'Pokaż mniej' : 'Pokaż wszystkie problemy (' + report.findings.length + ')'}
                    <ChevronDown size={17} className={detailsOpen ? 'audit-up' : ''} aria-hidden="true"/>
                  </button>}
                  <div className="audit-human-check">
                    <h3><Sparkles size={18} aria-hidden="true"/> Co jeszcze sprawdzamy osobiście?</h3>
                    <p>Wygląd i spójność marki, atrakcyjność oferty, wygodę kontaktu i rezerwacji, treści dla klientów oraz kwestie prawne. Tego nie da się rzetelnie ocenić samym PageSpeed.</p>
                  </div>
                </div>

                <aside className="audit-estimate">
                  <span className="audit-section-index">02 / ORIENTACYJNE KOSZTY</span>
                  <h2>Ile może kosztować poprawa?</h2>
                  <div className="audit-price-switch" role="group" aria-label="Model wyceny">
                    <button type="button" aria-pressed={pricing === 'freelancer'} onClick={() => setPricing('freelancer')}>Freelancer</button>
                    <button type="button" aria-pressed={pricing === 'agencja'} onClick={() => setPricing('agencja')}>Agencja</button>
                  </div>
                  <div className="audit-repair-price">
                    <span>Szacunkowy zakres prac</span>
                    {prices && prices.count > 0
                      ? <strong>{money(prices.low)} <span>–</span> {money(prices.high)}</strong>
                      : <strong>Brak wykrytych prac</strong>}
                    <small>netto · szacunek modelowy dla {pricing === 'freelancer' ? 'niezależnego wykonawcy' : 'agencji'}</small>
                  </div>
                  <div className="audit-estimate-rule"/>
                  <div className={'audit-suggestion audit-suggestion-' + report.recommendation}>
                    <span>REKOMENDACJA</span>
                    <h3>{report.recommendation === 'nowa-strona' ? 'Rozważ nową stronę zamiast łatania starej'
                      : report.recommendation === 'utrzymanie' ? 'Zadbaj o stały rozwój'
                        : 'Zacznij od najważniejszych poprawek'}</h3>
                    <p>{report.recommendation === 'nowa-strona'
                      ? 'Przy wielu usterkach i niskich wynikach warto porównać koszt napraw z nowym projektem.'
                      : report.recommendation === 'utrzymanie'
                        ? 'Wykryte problemy nie wskazują na pilną przebudowę. Możemy ocenić design i skuteczność kontaktu.'
                        : 'Kilka ukierunkowanych zmian może poprawić wygodę i widoczność strony.'}</p>
                  </div>
                  <div className="audit-new-site">
                    <span>ALTERNATYWA / NOWA STRONA ZUFORCE</span>
                    <strong>od 699 zł <small>netto</small></strong>
                    <p>Prosty projekt START. Większy zakres, dodatkowe funkcje i integracje wyceniamy indywidualnie.</p>
                  </div>
                  <a className="audit-brief-button" href={briefUrl}>Poproś o konkretną wycenę <ArrowUpRight size={18} aria-hidden="true"/></a>
                  <p className="audit-estimate-note">Widełki są autorskim modelem kosztów, <strong>nie zweryfikowaną średnią rynku</strong> ani ofertą. Zakresy dla podobnych usterek łączymy, aby nie liczyć tej samej pracy dwa razy. Przed wyceną konieczny jest przegląd strony.</p>
                </aside>
              </div>
              <div className="audit-report-footer">
                <div><strong>Źródło:</strong> {report.demo ? 'Dane demonstracyjne' : 'Google PageSpeed Insights / Lighthouse'} · {new Date(report.scannedAt).toLocaleDateString('pl-PL')}
                  {!report.demo && report.lighthouseVersion && ' · Lighthouse ' + report.lighthouseVersion}</div>
                <div><a href="https://pagespeed.web.dev/" target="_blank" rel="noopener noreferrer">Poznaj narzędzie Google <ExternalLink size={14} aria-hidden="true"/></a></div>
              </div>
            </div>
          </section>
        )}

        <section className="audit-below" aria-labelledby="audit-below-title">
          <div className="container audit-below-layout">
            <div><span className="audit-eyebrow">OD RAPORTU DO LEPSZEJ STRONY</span>
              <h2 id="audit-below-title">Nie musisz znać się na kodzie.<br/><span>Od tego jesteśmy my.</span></h2>
              <p>W ZuForce projektujemy strony internetowe, które dobrze wyglądają, są wygodne na telefonie i pokazują Twoją ofertę w jasny sposób. Jeśli chcesz poprawić obecną witrynę — porozmawiajmy.</p></div>
            <a href={briefUrl} className="audit-below-cta">Opowiedz nam o swojej firmie <ArrowUpRight size={20} aria-hidden="true"/></a>
          </div>
        </section>
        <AuditGuide/>
      </main>
      <footer className="audit-footer"><div className="container audit-footer-inner">
        <span>© {new Date().getFullYear()} ZuForce · Strony, które robią różnicę</span>
        <div><a href="/">Strona główna</a><a href="/brief/">Brief projektowy</a><a href="mailto:sirbieska@gmail.com">Kontakt</a><a href="/polityka-prywatnosci/">Polityka prywatności</a></div>
      </div></footer>
    </div>
  );
}

function AuditGuide() {
  const areas = [
    {title: 'Szybkość ładowania', text: 'Czas wczytania najważniejszej treści, płynność i stabilność układu (Core Web Vitals). Wolna strona traci klientów i pozycje w Google.'},
    {title: 'Dostępność', text: 'Czy strona jest czytelna dla wszystkich: kontrast, opisy obrazów, etykiety formularzy, obsługa z klawiatury.'},
    {title: 'Technologia i bezpieczeństwo', text: 'HTTPS, błędy w kodzie, przestarzałe rozwiązania i dobre praktyki budowy strony.'},
    {title: 'Widoczność w Google (SEO)', text: 'Tytuły, opisy, nagłówki, indeksowanie i inne techniczne podstawy, dzięki którym Google rozumie stronę.'},
  ];
  return <section className="landing-page landing-section" aria-labelledby="audit-guide-title">
    <div className="container">
      <p className="section-kicker">DARMOWY AUDYT STRONY INTERNETOWEJ</p>
      <h2 id="audit-guide-title">Co sprawdza audyt strony WWW?</h2>
      <p className="landing-text">Audyt korzysta z Google Lighthouse — tego samego narzędzia, którego używają programiści i specjaliści SEO. Wynik przekładamy na prostą ocenę 1–6, listę konkretnych problemów i orientacyjny koszt poprawek. Audyt jest bezpłatny i nie wymaga rejestracji.</p>
      <div className="landing-grid landing-grid-2">
        {areas.map(a => <article className="landing-card" key={a.title}><h3>{a.title}</h3><p>{a.text}</p></article>)}
      </div>
      <h2 style={{marginTop: 80}}>Pytania o audyt strony</h2>
      <div className="faq-list" style={{marginTop: 36, maxWidth: 860}}>
        {auditFaq.map(item => <details key={item.q} className="faq-item"><summary><h3>{item.q}</h3><span className="faq-icon" aria-hidden="true">+</span></summary><p>{item.a}</p></details>)}
      </div>
      <p className="landing-text">Chcesz poprawić wynik albo być wyżej w Google? Zobacz <a className="inline-link" href="/pozycjonowanie-chelm/">pozycjonowanie</a> lub <a className="inline-link" href="/strony-internetowe-chelm/">nowe strony internetowe</a>.</p>
    </div>
  </section>;
}
