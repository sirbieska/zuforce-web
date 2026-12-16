import { useRef, useState } from 'react';
import './app-portfolio.css';

const projects = [
  {
    id: 'zuforce-fit', name: 'ZuForce Fit', category: 'Osobisty dziennik treningowy',
    intro: 'Zaczęliśmy od planu jednej osoby. Z jej treningów, ulubionych posiłków i sposobu mierzenia postępów powstała aplikacja, którą można dalej rozwijać na własnych zasadach.',
    more: 'Na tym samym fundamencie możemy zbudować Twój zestaw ćwiczeń, dowolną liczbę serii i powtórzeń, a także agenta AI do proponowania treningów. Możesz zamówić analizę nawyków żywieniowych, powiadomienia o ustalonym bilansie kalorii i cykliczną wysyłkę raportów.',
    slides: [
      ['fit-weight', 'Postępy', 'Waga i obwody na wykresie', 'Wybierz zakres czasu i porównaj pomiary pasa, uda i bicepsa. Podsumowanie postępów możesz pobrać jako raport.'],
      ['fit-training', 'Trening', 'Każda seria ma swój zapis', 'Zaplanuj dzień w kalendarzu, a podczas ćwiczeń wpisuj ciężar i faktyczną liczbę powtórzeń. Notatka pomoże Ci przygotować kolejny trening.'],
      ['fit-food', 'Posiłki', 'Twój jadłospis pod ręką', 'Zapisuj własne posiłki, kalorie i makroskładniki. Dania, które często wracają na Twój talerz, dodasz ponownie z szybkiej listy.']
    ]
  },
  {
    id: 'zuforce-nauka', name: 'ZuForce Nauka', category: 'Gry edukacyjne dla klasy',
    intro: 'Jedna klasa, wspólny materiał i krótkie rundy przed sprawdzianem. Uczeń może przećwiczyć słówka, poprawić czas mnożenia albo zagrać w quiz łączący angielski, mnożenie i dzielenie.',
    more: 'Zakres gier dobieramy do materiału Twojej klasy. Masz listę słówek lub lekturę na sprawdzian? Na tej bazie możemy przygotować grę na czas albo dodać agenta AI, który ułoży pytania, przeprowadzi próbny test i wskaże zagadnienia do powtórki.',
    slides: [
      ['school-game', 'Wyścig', 'Dziesięć działań na czas', 'Zegar startuje wraz z pierwszym działaniem. Po pomyłce pojawia się podpowiedź, a czas biegnie dalej. Wynik możesz porównać z rekordami klasy.'],
      ['school-english', 'Angielski', 'Próba przed sprawdzianem z Unit 2', 'Dwadzieścia zadań z materiału danego działu. Uczeń tłumaczy słowa w obie strony, uzupełnia luki, odpowiada Yes lub No i może posłuchać wymowy.'],
      ['school-hub', 'Moja klasa', 'Własny rekord i wspólna rywalizacja', 'Panel ucznia zbiera historię gier i rekordy. Każda ukończona runda daje 100 punktów do rankingu aktywności klasy.']
    ]
  }
];

function ProjectGallery({ project }: { project: typeof projects[number] }) {
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const [file, , title, description] = project.slides[index];
  const src = '/portfolio-apps/' + file + '.jpg';
  const change = (step: number) => setIndex(i => (i + step + project.slides.length) % project.slides.length);
  return <article className="app-story" id={project.id} aria-labelledby={project.id + '-title'}>
    <header><p>{project.category}</p><h3 id={project.id + '-title'}>{project.name}</h3><p>{project.intro}</p></header>
    <div className="app-tour">
      <div>
        <button className="app-shot" type="button" onClick={() => dialog.current?.showModal()} aria-label={'Powiększ ekran: ' + title}>
          <img src={src} width="1030" height="625" alt={title} loading="lazy"/>
          <span>Powiększ ekran</span>
        </button>
        <small>Zrzut z aplikacji · dane demonstracyjne</small>
      </div>
      <div className="app-controls">
        <div className="app-switches" role="group" aria-label={'Widoki ' + project.name}>
          {project.slides.map(([key, label], i) => <button key={key} type="button" aria-pressed={index === i} onClick={() => setIndex(i)}>{label}</button>)}
        </div>
        <div aria-live="polite"><h4>{title}</h4><p>{description}</p></div>
        <details><summary>Jak dopasujemy ją do Ciebie?</summary><p>{project.more}</p></details>
      </div>
    </div>
    <dialog ref={dialog} className="app-lightbox" aria-label={'Galeria ' + project.name}
      onKeyDown={e => { if (e.key === 'ArrowLeft') change(-1); if (e.key === 'ArrowRight') change(1); }}>
      <div><strong>{project.name}</strong><button type="button" onClick={() => dialog.current?.close()}>Zamknij</button></div>
      <img src={src} alt={title} width="1030" height="625" loading="lazy"/>
      <div><button type="button" onClick={() => change(-1)}>Poprzedni</button><span aria-live="polite">{index + 1} / {project.slides.length}</span><button type="button" onClick={() => change(1)}>Następny</button></div>
    </dialog>
  </article>;
}

export default function AppPortfolio() {
  return <>{projects.map(project => <ProjectGallery key={project.id} project={project}/>)}<aside className="app-invite">
    <h3>Twój pomysł. Nasza realizacja.</h3>
    <p>Jakiej aplikacji brakuje Ci na co dzień? Opowiedz, co chcesz robić po swojemu. W ZuForce możemy zacząć od jednej potrzebnej funkcji i rozbudowywać ją razem z Tobą.</p>
    <a className="studio-contact" href="/brief/">Opowiedz o swojej aplikacji</a>
  </aside></>;
}
