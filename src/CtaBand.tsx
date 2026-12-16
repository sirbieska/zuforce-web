import {ArrowUpRight} from 'lucide-react';

export default function CtaBand({title = 'Twoja firma może być następna', text = 'Opowiedz o swoim pomyśle — przygotuję propozycję i wycenę bez zobowiązań. Gotowa strona zwykle w tydzień.'}: {title?: string; text?: string}) {
  return <section className="zf-cta-band">
    <div className="zf-hero-bg" aria-hidden="true"><span/><span/></div>
    <div className="container">
      <h2>{title}</h2>
      <p>{text}</p>
      <div className="zf-actions zf-actions-center">
        <a className="zf-btn zf-btn-primary" href="/brief/">Wyceń stronę <ArrowUpRight size={17} aria-hidden="true"/></a>
        <a className="zf-btn zf-btn-ghost" href="/audyt/">Darmowy audyt</a>
      </div>
    </div>
  </section>;
}
