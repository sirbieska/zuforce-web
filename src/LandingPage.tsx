import {ArrowLeft, ArrowUpRight, Check, Phone} from 'lucide-react';
import {company, formatPrice, mailto, packages} from './company';
import type {Landing} from './landings';
import SiteFooter from './SiteFooter';
import './legal.css';
import './landing.css';

const work = [
  {name: 'Studio K Fryzjer', place: 'Chełm', url: 'https://studiokfryzjer.pl/', text: 'Nowoczesna strona salonu fryzjerskiego: elegancka prezentacja marki i wygodna nawigacja na każdym ekranie.'},
  {name: 'IB Brows & Lashes', place: 'Chełm', url: 'https://ib-brows-lashes.netlify.app/', text: 'Strona salonu stylizacji brwi i rzęs ze szkoleniami, rezerwacją Booksy i porównaniami przed/po.'},
];

export default function LandingPage({page}: {page: Landing}) {
  return <div className="landing-page">
    <header className="brief-header"><div className="container brief-header-inner">
      <a href="/" aria-label="ZuForce — strona główna"><img src="/logo.svg" alt="ZuForce" width={1000} height={250}/></a>
      <nav className="landing-nav" aria-label="Menu">
        <a href="/strony-internetowe-chelm/">Strony WWW</a>
        <a href="/pozycjonowanie-chelm/">Pozycjonowanie</a>
        <a href="/audyt/">Darmowy audyt</a>
        <a className="landing-nav-phone" href={company.phoneHref}><Phone size={15} aria-hidden="true"/> {company.phone}</a>
      </nav>
    </div></header>

    <main id="top">
      <section className="landing-hero">
        <div className="container">
          <nav className="landing-breadcrumb" aria-label="Okruszki"><a href="/"><ArrowLeft size={14} aria-hidden="true"/> ZuForce</a><span aria-hidden="true">/</span><span>{page.h1} {page.h1Accent.replace('.', '')}</span></nav>
          <p className="section-kicker">{page.kicker}</p>
          <h1>{page.h1}<br/><span className="gradient-text">{page.h1Accent}</span></h1>
          <p className="landing-lead">{page.lead}</p>
          <div className="landing-actions">
            <a className="btn primary" href="/brief/">Wyceń projekt <ArrowUpRight size={18} aria-hidden="true"/></a>
            <a className="btn secondary" href={company.phoneHref}><Phone size={17} aria-hidden="true"/> {company.phone}</a>
          </div>
          <ul className="landing-highlights">
            {page.highlights.map(h => <li key={h.title}><strong>{h.title}</strong><span>{h.text}</span></li>)}
          </ul>
        </div>
      </section>

      {page.sections.map(section => <section className="section landing-section" key={section.title}>
        <div className="container">
          <p className="section-kicker">{section.kicker}</p>
          <h2>{section.title}</h2>
          {section.text && <p className="landing-text">{section.text}</p>}
          {section.items && <div className="landing-grid">
            {section.items.map(item => <article className="landing-card" key={item.title}><Check size={20} aria-hidden="true"/><h3>{item.title}</h3><p>{item.text}</p></article>)}
          </div>}
        </div>
      </section>)}

      {page.showWork && <section className="section landing-section landing-alt">
        <div className="container">
          <p className="section-kicker">REALIZACJE Z CHEŁMA</p>
          <h2>Strony, które już działają</h2>
          <div className="landing-grid landing-grid-2">
            {work.map(w => <article className="landing-card" key={w.name}>
              <span className="landing-card-meta">{w.place}</span>
              <h3>{w.name}</h3><p>{w.text}</p>
              <a className="landing-link" href={w.url} target="_blank" rel="noopener noreferrer">Zobacz stronę <ArrowUpRight size={16} aria-hidden="true"/></a>
            </article>)}
          </div>
          <p className="landing-text"><a className="landing-link" href="/#realizacje">Wszystkie realizacje, także aplikacje webowe <ArrowUpRight size={16} aria-hidden="true"/></a></p>
        </div>
      </section>}

      {page.showPackages && <section className="section landing-section">
        <div className="container">
          <p className="section-kicker">PAKIETY I CENY</p>
          <h2>Wybierz punkt wyjścia</h2>
          <div className="landing-grid">
            {packages.map(p => <article className={'landing-card landing-price' + (p.featured ? ' is-featured' : '')} key={p.name}>
              <span className="landing-card-meta">{p.name}{p.featured && ' · POLECAM'}</span>
              <p className="landing-price-value"><small>od</small> {formatPrice(p.price)} <small>netto</small></p>
              <p>{p.lead}</p>
              <ul>{p.features.map(f => <li key={f}><Check size={15} aria-hidden="true"/> {f}</li>)}</ul>
            </article>)}
          </div>
          <p className="landing-small">Ceny netto, do których doliczany jest VAT. Domena, hosting, dodatkowe integracje i późniejsza opieka są wyceniane osobno.</p>
        </div>
      </section>}

      <section className="section landing-section landing-alt" aria-labelledby="landing-faq">
        <div className="container landing-faq">
          <p className="section-kicker">PYTANIA I ODPOWIEDZI</p>
          <h2 id="landing-faq">Najczęstsze pytania</h2>
          <div className="faq-list">
            {page.faq.map(item => <details key={item.q} className="faq-item"><summary><h3>{item.q}</h3><span className="faq-icon" aria-hidden="true">+</span></summary><p>{item.a}</p></details>)}
          </div>
          {page.note && <p className="landing-small">{page.note}</p>}
        </div>
      </section>

      <section className="landing-cta">
        <div className="container">
          <h2>{page.cta.title}</h2>
          <p>{page.cta.text}</p>
          <div className="landing-actions">
            <a className="btn primary" href="/brief/">Wypełnij brief (5–10 min) <ArrowUpRight size={18} aria-hidden="true"/></a>
            <a className="btn secondary" href="/audyt/">Darmowy audyt strony</a>
            <a className="btn secondary" href={mailto(page.cta.subject)}>Napisz e-mail</a>
          </div>
        </div>
      </section>
    </main>
    <SiteFooter/>
  </div>;
}
