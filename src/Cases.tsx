import {ArrowLeft, ArrowUpRight, Check} from 'lucide-react';
import AppPortfolio from './AppPortfolio';
import LaptopPreview from './LaptopPreview';
import SiteFooter from './SiteFooter';
import SiteHeader from './SiteHeader';
import {cases, type CaseStudy} from './cases';
import CtaBand from './CtaBand';
import './legal.css';

const apps = [
  {name: 'ZuForce Fit', text: 'Dziennik treningowy z AI: analiza postępów i posiłków, nowe cele, plan żywieniowy i treningowy oraz agent AI jako osobisty trener.', image: '/portfolio-apps/fit-weight.jpg', href: '#zuforce-fit'},
  {name: 'ZuForce Nauka', text: 'Sześć gier edukacyjnych z AI (Claude i ChatGPT): dzieci rywalizują, grają o nagrody i zdobywają wiedzę. Korzystają już dwie klasy trzecie.', image: '/portfolio-apps/school-game.jpg', href: '#zuforce-nauka'},
  {name: 'Mikołajkowe koło', text: 'Darmowe losowanie mikołajek: koło fortuny w klasie albo pokój online z prywatnymi PIN-ami. Nikt nie wylosuje siebie.', image: '/portfolio-apps/mikolajki-kolo.jpg', href: '/blog/mikolajkowe-kolo-losowanie-prezentow-dla-klasy/'},
];

export function CasesIndex() {
  return <div className="zf-page">
    <SiteHeader current="/realizacje/"/>
    <main id="top">
      <section className="zf-hero zf-hero-compact">
        <div className="zf-hero-bg" aria-hidden="true"><span/><span/></div>
        <div className="container">
          <nav className="zf-breadcrumb" aria-label="Okruszki"><a href="/"><ArrowLeft size={14} aria-hidden="true"/> ZuForce</a><span aria-hidden="true">/</span><span>Realizacje</span></nav>
          <p className="zf-kicker">REALIZACJE · STRONY I APLIKACJE</p>
          <h1 className="zf-h1">Prawdziwe projekty.<br/><span className="zf-gradient">Prawdziwi klienci.</span></h1>
          <p className="zf-lead">Strony salonów z Chełma i autorskie aplikacje webowe. Każda realizacja powstała od zera — bez gotowych szablonów.</p>
        </div>
      </section>

      <section className="zf-section">
        <div className="container">
          <p className="zf-kicker">STRONY INTERNETOWE</p>
          <h2 className="zf-h2">Strony dla firm z Chełma</h2>
          <div className="zf-grid zf-grid-2">
            {cases.map(c => <a className="zf-card zf-case-card" key={c.slug} href={`/realizacje/${c.slug}/`}>
              <div className="zf-case-thumb"><img src={c.screenshot} alt={`Zrzut ekranu strony ${c.name} ${c.nameAccent}`} width={1600} height={900} loading="lazy"/></div>
              <span className="zf-card-meta">{c.industry} · {c.place}</span>
              <h3>{c.name} <span className="zf-gradient">{c.nameAccent}</span></h3>
              <p>{c.lead}</p>
              <span className="zf-link">Zobacz realizację <ArrowUpRight size={16} aria-hidden="true"/></span>
            </a>)}
          </div>
        </div>
      </section>

      <section className="zf-section zf-section-alt">
        <div className="container">
          <p className="zf-kicker">APLIKACJE WEBOWE</p>
          <h2 className="zf-h2">Aplikacje szyte na miarę</h2>
          <div className="zf-grid zf-grid-2">
            {apps.map(a => <a className="zf-card zf-case-card" key={a.name} href={a.href}>
              <div className="zf-case-thumb"><img src={a.image} alt={`Ekran aplikacji ${a.name}`} width={1030} height={625} loading="lazy"/></div>
              <h3>{a.name}</h3><p>{a.text}</p>
              <span className="zf-link">Zobacz ekrany <ArrowUpRight size={16} aria-hidden="true"/></span>
            </a>)}
          </div>
          <div className="zf-apps"><AppPortfolio/></div>
        </div>
      </section>
      <CtaBand/>
    </main>
    <SiteFooter/>
    
  </div>;
}

export function CaseStudyPage({item}: {item: CaseStudy}) {
  const others = cases.filter(c => c.slug !== item.slug);
  return <div className="zf-page">
    <SiteHeader current="/realizacje/"/>
    <main id="top">
      <section className="zf-hero zf-hero-compact">
        <div className="zf-hero-bg" aria-hidden="true"><span/><span/></div>
        <div className="container zf-case-hero">
          <div>
            <nav className="zf-breadcrumb" aria-label="Okruszki"><a href="/"><ArrowLeft size={14} aria-hidden="true"/> ZuForce</a><span aria-hidden="true">/</span><a href="/realizacje/">Realizacje</a><span aria-hidden="true">/</span><span>{item.name} {item.nameAccent}</span></nav>
            <p className="zf-kicker">{item.industry.toUpperCase()} · {item.place.toUpperCase()}</p>
            <h1 className="zf-h1">{item.name} <span className="zf-gradient">{item.nameAccent}</span></h1>
            <p className="zf-lead">{item.lead}</p>
            <div className="zf-actions">
              <a className="zf-btn zf-btn-primary" href={item.url} target="_blank" rel="noopener noreferrer">Zobacz stronę na żywo <ArrowUpRight size={17} aria-hidden="true"/></a>
              <a className="zf-btn zf-btn-ghost" href="/brief/">Chcę podobną stronę</a>
            </div>
            <ul className="zf-tags" aria-label="Technologie i zakres">{item.tech.map(t => <li key={t}>{t}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="zf-section">
        <div className="container zf-case-preview">
          <LaptopPreview name={`${item.name} ${item.nameAccent}`} url={item.url} screenshot={item.screenshot} theme={item.theme}/>
        </div>
      </section>

      <section className="zf-section zf-section-alt">
        <div className="container zf-split">
          <div>
            <p className="zf-kicker">01 / CEL</p>
            <h2 className="zf-h2">Czego potrzebował klient</h2>
          </div>
          <ul className="zf-checklist">{item.goal.map(g => <li key={g}><Check size={18} aria-hidden="true"/> {g}</li>)}</ul>
        </div>
      </section>

      <section className="zf-section">
        <div className="container">
          <p className="zf-kicker">02 / ROZWIĄZANIE</p>
          <h2 className="zf-h2">Co zaprojektowaliśmy</h2>
          <div className="zf-grid zf-grid-2">
            {item.solution.map((s, i) => <article className="zf-card" key={s.title}><span className="zf-card-num">{String(i + 1).padStart(2, '0')}</span><h3>{s.title}</h3><p>{s.text}</p></article>)}
          </div>
        </div>
      </section>

      {item.results && <section className="zf-light zf-results-case" aria-labelledby="case-results-title">
        <div className="container">
          <div className="zf-section-head">
            <div><p className="zf-kicker">WYNIKI W GOOGLE</p><h2 id="case-results-title" className="zf-h2">Liczby, nie obietnice.</h2></div>
            <p>{item.results.period}</p>
          </div>
          <div className="zf-stats">{item.results.stats.map(st => <div className="zf-stat" key={st.label}><strong>{st.value}</strong><span>{st.label}</span></div>)}</div>
          <p className="zf-note">{item.results.note}</p>
        </div>
      </section>}

      <section className="zf-section zf-section-alt">
        <div className="container zf-split">
          <div>
            <p className="zf-kicker">03 / EFEKT</p>
            <h2 className="zf-h2">Co otrzymał klient</h2>
          </div>
          <ul className="zf-checklist">{item.delivered.map(d => <li key={d}><Check size={18} aria-hidden="true"/> {d}</li>)}</ul>
        </div>
      </section>

      <section className="zf-section">
        <div className="container">
          <p className="zf-kicker">INNE REALIZACJE</p>
          <div className="zf-grid zf-grid-2">
            {others.map(c => <a className="zf-card" key={c.slug} href={`/realizacje/${c.slug}/`}><span className="zf-card-meta">{c.industry}</span><h3>{c.name} {c.nameAccent}</h3><span className="zf-link">Zobacz <ArrowUpRight size={16} aria-hidden="true"/></span></a>)}
            <a className="zf-card" href={item.related.href}><span className="zf-card-meta">OFERTA</span><h3>{item.related.label}</h3><span className="zf-link">Sprawdź <ArrowUpRight size={16} aria-hidden="true"/></span></a>
          </div>
        </div>
      </section>
      <CtaBand/>
    </main>
    <SiteFooter/>
    
  </div>;
}
