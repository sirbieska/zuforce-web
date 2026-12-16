import {useState} from 'react';
import {ArrowUpRight, Menu, Phone, X} from 'lucide-react';
import {company} from './company';

// Jeden nagłówek dla strony głównej i wszystkich podstron: 6 pozycji menu + jedno główne wezwanie do działania.
export const navItems = [
  {href: '/strony-internetowe-chelm/', label: 'Strony WWW'},
  {href: '/pozycjonowanie-chelm/', label: 'Pozycjonowanie'},
  {href: '/realizacje/', label: 'Realizacje'},
  {href: '/#pakiety', label: 'Cennik'},
  {href: '/blog/', label: 'Blog'},
  {href: '/audyt/', label: 'Darmowy audyt'},
];

export default function SiteHeader({overlay = false, current}: {overlay?: boolean; current?: string}) {
  const [open, setOpen] = useState(false);
  return <header className={'zf-header' + (overlay ? ' is-overlay' : '') + (open ? ' is-open' : '')}>
    <div className="container zf-header-inner">
      <a className="zf-header-logo" href="/" aria-label="ZuForce — strona główna"><img src="/logo.svg" alt="ZuForce" width={1000} height={250}/></a>
      <nav id="zf-menu" className="zf-nav" aria-label="Menu główne">
        {navItems.map(item => <a key={item.href} href={item.href} aria-current={current === item.href ? 'page' : undefined} onClick={() => setOpen(false)}>{item.label}</a>)}
        <a className="zf-nav-phone-mobile" href={company.phoneHref}><Phone size={16} aria-hidden="true"/> {company.phone}</a>
      </nav>
      <div className="zf-header-actions">
        <a className="zf-header-phone" href={company.phoneHref} aria-label={'Zadzwoń: ' + company.phone}><Phone size={16} aria-hidden="true"/><span>{company.phone}</span></a>
        <a className="zf-btn zf-btn-primary zf-header-cta" href="/brief/">Wyceń stronę <ArrowUpRight size={16} aria-hidden="true"/></a>
        <button type="button" className="zf-menu-toggle" aria-expanded={open} aria-controls="zf-menu" aria-label={open ? 'Zamknij menu' : 'Otwórz menu'} onClick={() => setOpen(!open)}>{open ? <X size={22}/> : <Menu size={22}/>}</button>
      </div>
    </div>
  </header>;
}

// Stały pasek na telefonach: najważniejsze akcje zawsze pod kciukiem.
export function MobileCta() {
  return <div className="zf-mobile-cta" role="region" aria-label="Szybki kontakt">
    <a className="zf-mobile-cta-call" href={company.phoneHref}><Phone size={18} aria-hidden="true"/> Zadzwoń</a>
    <a className="zf-mobile-cta-main" href="/brief/">Wyceń stronę <ArrowUpRight size={18} aria-hidden="true"/></a>
  </div>;
}
