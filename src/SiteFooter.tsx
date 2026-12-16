import {Mail, MapPin, Phone} from 'lucide-react';
import {company} from './company';
import {MobileCta} from './SiteHeader';

// Wspólna stopka dla wszystkich podstron. Dane firmy pochodzą z src/company.ts;
// puste pola są pomijane, żeby nie publikować zaślepek.
export default function SiteFooter() {
  const address = company.street ? [company.street, [company.postalCode, company.city].filter(Boolean).join(' ')].join(', ') : '';
  return <footer className="site-footer">
    <div className="container site-footer-grid">
      <div className="site-footer-brand">
        <a href="/" aria-label="ZuForce — strona główna"><img src="/logo.svg" alt="ZuForce" width={1000} height={250} loading="lazy"/></a>
        <p>Nowoczesne strony internetowe i aplikacje webowe dla firm z całej Polski i świata.</p>
      </div>
      <nav className="site-footer-col" aria-label="Oferta">
        <h2>Oferta</h2>
        <a href="/strony-internetowe-chelm/">Strony internetowe Chełm</a>
        <a href="/pozycjonowanie-chelm/">Pozycjonowanie Chełm</a>
        <a href="/realizacje/">Realizacje</a>
        <a href="/#pakiety">Pakiety i ceny</a>
        <a href="/dla-salonow-beauty/">Strony dla salonów beauty</a>
        <a href="/audyt/">Darmowy audyt strony</a>
      </nav>
      <nav className="site-footer-col" aria-label="Informacje">
        <h2>Informacje</h2>
        <a href="/blog/">Blog i poradniki</a>
        <a href="/#faq">Najczęstsze pytania</a>
        <a href="/brief/">Brief projektowy</a>
        <a href="/polityka-prywatnosci/">Polityka prywatności</a>
      </nav>
      <address className="site-footer-col">
        <h2>Kontakt</h2>
        <a href={company.phoneHref}><Phone size={15} aria-hidden="true"/> {company.phone}</a>
        <a href={'mailto:' + company.email}><Mail size={15} aria-hidden="true"/> {company.email}</a>
        <span><MapPin size={15} aria-hidden="true"/> {company.city}, {company.region}</span>
      </address>
    </div>
    <div className="container site-footer-legal">
      <span>© {new Date().getFullYear()} {company.legalName || company.brand}</span>
      {address && <span>{address}</span>}
      {company.nip && <span>NIP {company.nip}</span>}
      {company.regon && <span>REGON {company.regon}</span>}
    </div>
  <MobileCta/>
  </footer>;
}
