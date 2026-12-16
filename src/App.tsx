import './studio-hero.css';
import LogoIntro from './LogoIntro';
import SplitText from './components/SplitText';
import SignatureValueSection from './SignatureValueSection';
import SiteHeader from './SiteHeader';
import {cases} from './cases';
import {posts} from './blog';
import SiteFooter from './SiteFooter';
import './legal.css';
import {company, faq, formatPrice, mailto, packages} from './company';
import {landings} from './landings';
import {lazy, useCallback, useLayoutEffect, Suspense, useState} from 'react';
import {motion, useReducedMotion, useScroll} from 'framer-motion';
import {ArrowUpRight, ArrowRight, Code2, Gauge, Smartphone, Layers3, Check} from 'lucide-react';

const HomeMotion = lazy(() => import('./HomeMotion'));
const BeautyLanding = lazy(() => import('./BeautyLanding'));
const Brief = lazy(() => import('./Brief'));
const AuditPage = lazy(() => import('./AuditPage'));
const PrivacyPolicy = lazy(() => import('./PrivacyPolicy'));
const LandingPage = lazy(() => import('./LandingPage'));
const CasesIndex = lazy(() => import('./Cases').then(m => ({default: m.CasesIndex})));
const CaseStudyPage = lazy(() => import('./Cases').then(m => ({default: m.CaseStudyPage})));
const BlogIndex = lazy(() => import('./Blog').then(m => ({default: m.BlogIndex})));
const BlogPost = lazy(() => import('./Blog').then(m => ({default: m.BlogPost})));

const normalize = (path: string) => (path.replace(/\/+$/, '') || '/');

const services=[{icon:Code2,n:'01',title:'Strony internetowe',desc:'Autorskie strony, które wyróżniają markę i prowadzą użytkownika do kontaktu.'},{icon:Smartphone,n:'02',title:'Responsive by design',desc:'Perfekcyjne doświadczenie na telefonie, tablecie i dużym ekranie.'},{icon:Gauge,n:'03',title:'Szybkość i jakość',desc:'Przemyślana architektura, wydajność i dbałość o każdy detal.'},{icon:Layers3,n:'04',title:'Rozwój i opieka',desc:'Projekt gotowy na kolejne funkcje i rozwój Twojego biznesu.'}];
const workCards=[
 ...cases.map(c=>({href:`/realizacje/${c.slug}/`,name:`${c.name} ${c.nameAccent}`,meta:`${c.industry} · ${c.place}`,image:c.screenshot,alt:`Zrzut ekranu strony ${c.name} ${c.nameAccent}`})),
 {href:'/realizacje/#zuforce-fit',name:'ZuForce Fit',meta:'Aplikacja · dziennik treningowy',image:'/portfolio-apps/fit-weight.jpg',alt:'Ekran aplikacji ZuForce Fit'},
 {href:'/realizacje/#zuforce-nauka',name:'ZuForce Nauka',meta:'Aplikacja · gry edukacyjne',image:'/portfolio-apps/school-game.jpg',alt:'Ekran aplikacji ZuForce Nauka'},
];
const process=[
 {n:'01',title:'Poznajemy Twój pomysł',desc:'Zaczynamy od rozmowy. Poznajemy Twoją firmę, klientów i cele. Tłumaczymy możliwości prostym językiem i wspólnie wybieramy najlepszy kierunek.'},
 {n:'02',title:'Projektujemy razem',desc:'Przygotowujemy koncepcję, układ i design. Pokazujemy postępy, zbieramy uwagi i dopracowujemy projekt, zanim zaczniemy wdrożenie.'},
 {n:'03',title:'Budujemy i wdrażamy',desc:'Tworzymy responsywną stronę, pomagamy w wyborze i zakupie domeny oraz hostingu, a potem przeprowadzamy publikację krok po kroku.'},
 {n:'04',title:'Testujemy i poprawiamy',desc:'Sprawdzamy stronę na telefonach i komputerach, weryfikujemy działanie formularzy i szybkość, poprawiamy błędy oraz nanosimy uzgodnione korekty.'},
 {n:'05',title:'Pomagamy być widocznym',desc:'Dbamy o techniczne podstawy SEO i podpowiadamy, jak rozwijać widoczność w Google. Pomagamy skonfigurować analitykę i zrozumieć statystyki odwiedzin.'},
 {n:'06',title:'Jesteśmy także po starcie',desc:'Po publikacji nie zostajesz sam. Oferujemy dalszy serwis, aktualizacje, pomoc techniczną i rozwój strony — na ustalonych wcześniej zasadach.'}
];
function Reveal({children,className='',delay=0}:{children:React.ReactNode,className?:string,delay?:number}){const reduce=useReducedMotion();return <motion.div className={className} initial={reduce?false:{opacity:0,y:28}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.14}} transition={{duration:.65,delay,ease:[.2,.7,.2,1]}}>{children}</motion.div>}

function ProcessSteps(){return <section id="proces" className="section zf-process"><div className="container"><Reveal className="section-top"><div><div className="section-kicker">OD POMYSŁU DO EFEKTU</div><h2>Gotowa strona<br/><span className="gradient-text">zwykle w tydzień.</span></h2></div><p>Prowadzę Cię za rękę — od pierwszej rozmowy po publikację i opiekę. Każdy etap wyjaśniam prostym językiem.</p></Reveal><ol className="zf-steps">{process.map(step=><li key={step.n} className="zf-step"><span className="zf-step-num">{step.n}</span><h3>{step.title}</h3><p>{step.desc}</p></li>)}</ol></div></section>}


const demoIndustries=[{id:'beauty',label:'Salon beauty',name:'Atelier Piękna',headline:'Piękno w każdym detalu.',tag:'STUDIO URODY',detail:'Zarezerwuj chwilę tylko dla siebie'},{id:'food',label:'Restauracja',name:'Bistro Nova',headline:'Smak, który zostaje.',tag:'BISTRO & KUCHNIA',detail:'Odkryj nasze menu'},{id:'build',label:'Usługi / remonty',name:'Forma Dom',headline:'Tworzymy lepszą przestrzeń.',tag:'USŁUGI DLA DOMU',detail:'Zobacz nasze realizacje'},{id:'trainer',label:'Trener personalny',name:'FORMA LAB',headline:'Silniejszy każdego dnia.',tag:'TRENING PERSONALNY',detail:'Umów swój pierwszy trening'}] as const;
const demoStyles=[{id:'elegant',label:'Elegancki'},{id:'bold',label:'Nowoczesny'},{id:'minimal',label:'Minimalistyczny'}] as const;
const demoColors=[{id:'blue',label:'Niebieski',hex:'#40c7ff'},{id:'violet',label:'Fioletowy',hex:'#a78bfa'},{id:'gold',label:'Złoty',hex:'#e7bc72'}] as const;
function IndustryScene({industry}:{industry:string}){
 return <div className={`industry-scene scene-${industry}`} aria-hidden="true" key={industry}>
  {industry==='trainer'&&<><div className="scene-gym-floor"/><div className="scene-gym-rack"><i/><i/><i/></div><div className="scene-gym-dumbbell">🏋️</div><div className="scene-gym-pulse">POWER · FOCUS</div></>}
  {industry==='beauty'&&<><div className="scene-beauty-glow"/><div className="scene-beauty-nails">💅</div><div className="scene-beauty-scissors">✂️</div><div className="scene-beauty-spark">✦</div></>}
  {industry==='build'&&<><div className="scene-build-wall"/><div className="scene-build-ladder"><i/><i/><i/><i/><i/></div><div className="scene-build-roller">🖌️</div><div className="scene-build-paint">🪣</div></>}
  {industry==='food'&&<><div className="scene-food-plate">🍽️</div><div className="scene-food-leaf">🌿</div><div className="scene-food-spark">✦</div></>}
 </div>;
}
function WebsitePlayground(){
 const [industry,setIndustry]=useState<string>('beauty');const [style,setStyle]=useState<string>('elegant');const [color,setColor]=useState<string>('blue');
 const selected=demoIndustries.find(i=>i.id===industry)||demoIndustries[0];const accent=demoColors.find(c=>c.id===color)||demoColors[0];
 const subject=encodeURIComponent(`ZuForce — projekt strony: ${selected.label}`);
 const body=encodeURIComponent(`Cześć! Chcę zapytać o stronę internetową.\nBranża: ${selected.label}\nStyl: ${demoStyles.find(s=>s.id===style)?.label}\nKolor: ${accent.label}\n\nOpowiem więcej o mojej firmie:`);
 return <section className="section playground" id="zaprojektuj"><div className="container"><Reveal><div className="section-kicker">TWOJA KOLEJ / INTERAKTYWNE DEMO</div><h2>Pobaw się designem.<br/><span className="gradient-text">Zobacz swój pomysł.</span></h2><p className="playground-lead">Wybierz branżę, styl i kolor. Podgląd zmieni się na żywo — bez rejestracji i bez zobowiązań. To koncepcja demonstracyjna, nie gotowy projekt.</p></Reveal><div className="playground-layout"><div className="playground-controls"><fieldset><legend>01 / Twoja branża</legend><div className="playground-options">{demoIndustries.map(i=><button type="button" key={i.id} aria-pressed={industry===i.id} onClick={()=>setIndustry(i.id)}>{i.label}</button>)}</div></fieldset><fieldset><legend>02 / Styl strony</legend><div className="playground-options">{demoStyles.map(i=><button type="button" key={i.id} aria-pressed={style===i.id} onClick={()=>setStyle(i.id)}>{i.label}</button>)}</div></fieldset><fieldset><legend>03 / Kolor przewodni</legend><div className="playground-options">{demoColors.map(i=><button type="button" key={i.id} aria-pressed={color===i.id} onClick={()=>setColor(i.id)}><span className="playground-swatch" style={{background:i.hex}}/>{i.label}</button>)}</div></fieldset><a className="btn primary playground-send" href={`mailto:${company.email}?subject=${subject}&body=${body}`}>Chcę podobną stronę <ArrowUpRight size={18}/></a><p className="playground-note">Kliknięcie otworzy Twoją pocztę z wybranymi ustawieniami.</p></div><div className={`playground-preview style-${style} industry-${industry}`} style={{'--demo-accent':accent.hex} as React.CSSProperties}><div className="playground-window"><div className="playground-window-top"><span className="playground-dots">● ● ●</span><span>podgląd Twojej strony</span><span>↗</span></div><div className="playground-demo"><div className="playground-demo-nav"><strong>{selected.name}</strong><span>O nas &nbsp; Oferta &nbsp; Kontakt</span></div><div className="playground-demo-hero"><span className="playground-demo-tag">{selected.tag}</span><h3 key={selected.headline}>{selected.headline}</h3><p>{selected.detail}</p><span className="playground-demo-button">Poznaj ofertę ↗</span><IndustryScene industry={industry}/><div className="playground-demo-shape" aria-hidden="true"><span/></div></div><div className="playground-demo-bottom"><span>INDYWIDUALNY PROJEKT</span><span>01 / 03</span></div></div></div><div className="playground-preview-label">PODGLĄD NA ŻYWO <span>●</span></div></div></div></div></section>;
}


function FaqSection(){
 return <section id="faq" className="section faq" aria-labelledby="faq-title"><div className="container faq-layout"><Reveal><div className="section-kicker">NAJCZĘSTSZE PYTANIA</div><h2 id="faq-title">Zanim zapytasz<br/><span className="gradient-text">— odpowiadamy.</span></h2><p className="faq-lead">Nie znalazłeś odpowiedzi? Zadzwoń pod <a href={company.phoneHref}>{company.phone}</a> albo wypełnij <a href="/brief/">brief projektowy</a>.</p></Reveal><div className="faq-list">{faq.map(item=><details key={item.q} className="faq-item"><summary><h3>{item.q}</h3><span className="faq-icon" aria-hidden="true">+</span></summary><p>{item.a}</p></details>)}</div></div></section>;
}
function ScrollProgress(){const {scrollYProgress}=useScroll();const reduce=useReducedMotion();return <motion.div className="site-scroll-progress" style={{scaleX:scrollYProgress}} transition={reduce?{duration:0}:undefined} aria-hidden="true"/>}

const pageFallback = <div style={{minHeight:'100vh',display:'grid',placeItems:'center',background:'#071724',color:'#e9f6fb'}} role="status">Ładowanie…</div>;

// `path` przychodzi z serwera podczas prerenderingu, a w przeglądarce z window.location.
function App({path}:{path?:string}){
 const route = normalize(path ?? (typeof window === 'undefined' ? '/' : window.location.pathname));
 if(route === '/brief') return <Suspense fallback={pageFallback}><Brief/></Suspense>;
 if(route === '/audyt') return <Suspense fallback={pageFallback}><AuditPage/></Suspense>;
 if(route === '/dla-salonow-beauty') return <Suspense fallback={pageFallback}><BeautyLanding/></Suspense>;
 if(route === '/polityka-prywatnosci') return <Suspense fallback={pageFallback}><PrivacyPolicy/></Suspense>;
 const landing = landings.find(l => l.path === route);
 if(landing) return <Suspense fallback={pageFallback}><LandingPage page={landing}/></Suspense>;
 if(route === '/realizacje') return <Suspense fallback={pageFallback}><CasesIndex/></Suspense>;
 const caseItem = cases.find(c => route === '/realizacje/' + c.slug);
 if(caseItem) return <Suspense fallback={pageFallback}><CaseStudyPage item={caseItem}/></Suspense>;
 if(route === '/blog') return <Suspense fallback={pageFallback}><BlogIndex/></Suspense>;
 const post = posts.find(p => route === '/blog/' + p.slug);
 if(post) return <Suspense fallback={pageFallback}><BlogPost post={post}/></Suspense>;
 return <Home/>;
}

function Home(){
 const reducedMotion = useReducedMotion();
 // Serwer zawsze renderuje gotową stronę (pełna treść dla Google i narzędzi AI).
 // Animację powitalną włącza skrypt w <head> (atrybut data-intro), raz na sesję.
 const [phase, setPhase] = useState<'intro' | 'travel' | 'ready'>('ready');
 useLayoutEffect(() => { if (document.documentElement.hasAttribute('data-intro')) setPhase('intro'); }, []);
 const startTravel = useCallback(() => { document.documentElement.removeAttribute('data-intro'); setPhase('travel'); }, []);
 const stage = reducedMotion ? 'ready' : phase;
 return <div className="site">{stage === 'intro' && <LogoIntro onFinish={startTravel}/>}
<SiteHeader overlay/>
<Suspense fallback={null}><HomeMotion/></Suspense><ScrollProgress/><main id="top"><section className="studio-hero" data-stage={stage} aria-labelledby="studio-headline">
  <div className="brand-runway" aria-hidden="true">
    <div className="brand-traveller" onAnimationEnd={event => {
      if (event.animationName === 'brand-arrival') setPhase('ready');
    }}>
      <div className="brand-emblem"/>
      <div className="brand-wordmark"/>
    </div>
  </div>
  <div className="container studio-hero-layout">
    <p className="studio-location">Chełm i okolice · Zdalnie w całej Polsce</p>
    <h1 id="studio-headline" aria-label="Strony WWW, które robią różnicę.">
      {['Strony WWW,', 'które robią różnicę.'].map((line, i) => (
        <span className="studio-line" key={line}>
          {stage !== 'ready' || reducedMotion ? line : <SplitText text={line} tag="span" splitType="words" textAlign="left" trigger="load"
            delay={45} duration={0.59} from={{ x: -24, opacity: 0 }} to={{ x: 0, opacity: 1, delay: i * 0.135 }}/>}
        </span>
      ))}
    </h1>
    <p className="studio-lead">Od strony salonu z rezerwacją wizyt po aplikację do nauki. Projektujemy w Chełmie i pomagamy firmom z całej Polski przejść od pomysłu do publikacji.</p>
    <div className="studio-actions">
      <a className="studio-contact" href="#kontakt">Porozmawiajmy o projekcie</a>
      <a className="studio-work" href="#realizacje">Zobacz realizacje</a>
    </div>
    <a className="studio-audit" href="/audyt/">Masz już stronę? Sprawdź ją bezpłatnie</a>
  </div>

</section>
<SignatureValueSection/>
<section id="uslugi" className="section services"><div className="container"><Reveal className="section-top"><div><div className="section-kicker">CO ROBIMY</div><h2>Wszystko, czego potrzebuje<br/><span className="gradient-text">Twoja obecność online.</span></h2></div><p>Tworzymy strony internetowe dla firm z Chełma, okolic i całej Polski. Bez gotowych szablonów — rozwiązania dopasowane do Twojej marki. Zobacz też <a className="inline-link" href="/strony-internetowe-chelm/">strony WWW w Chełmie</a> i <a className="inline-link" href="/pozycjonowanie-chelm/">pozycjonowanie</a>.</p></Reveal><div className="services-grid">{services.map((s,i)=><Reveal key={s.n} delay={i*.08}><article className="service-card"><div className="service-top"><span>{s.n} / 04</span><s.icon size={27} strokeWidth={1.5}/></div><h3>{s.title}</h3><p>{s.desc}</p><div className="card-line"/></article></Reveal>)}</div></div></section>
<section className="beauty-home-callout" aria-labelledby="beauty-home-title"><div className="container beauty-home-callout-layout"><div className="beauty-home-copy"><span className="beauty-home-kicker"><span aria-hidden="true">✦</span> NOWA OFERTA / DLA BRANŻY BEAUTY</span><h2 id="beauty-home-title">Twój salon zasługuje<br/>na <em>wyjątkową stronę.</em></h2><p>Strony WWW dla fryzjerów, studiów brwi i rzęs oraz salonów kosmetycznych. Zobacz nasze realizacje i przekonaj się, jak możemy pokazać charakter Twojej marki.</p><a href="/dla-salonow-beauty/" className="beauty-home-link">Poznaj ofertę dla salonów <ArrowUpRight size={18} aria-hidden="true"/></a></div><div className="beauty-home-art" aria-hidden="true"><div className="beauty-home-art-glow"/><div className="beauty-home-art-card beauty-home-art-studio"><small>ZUFORCE / PROJECT 01</small><strong>STUDIO K</strong><span>Fryzjer</span></div><div className="beauty-home-art-card beauty-home-art-ib"><small>ZUFORCE / PROJECT 02</small><strong>IB BROWS</strong><span>&amp; Lashes ✦</span></div><div className="beauty-home-art-caption">STUDIO · BEAUTY · WWW</div></div></div></section>
<WebsitePlayground/><ProcessSteps/><section id="realizacje" className="section showcase"><div className="container"><Reveal className="section-top"><div><div className="section-kicker">WYBRANE REALIZACJE</div><h2>Strony i aplikacje<br/><span className="gradient-text">uszyte na miarę.</span></h2></div><p>Strony dwóch salonów z Chełma i autorskie aplikacje webowe. Kliknij, żeby zobaczyć, jak powstały.</p></Reveal><div className="zf-grid zf-grid-4">{workCards.map((w,i)=><Reveal key={w.href} delay={i*.06}><a className="zf-card zf-case-card" href={w.href}><div className="zf-case-thumb"><img src={w.image} alt={w.alt} width={1600} height={900} loading="lazy"/></div><span className="zf-card-meta">{w.meta}</span><h3>{w.name}</h3><span className="zf-link">Zobacz <ArrowUpRight size={16} aria-hidden="true"/></span></a></Reveal>)}</div><a className="zf-link zf-link-more" href="/realizacje/">Wszystkie realizacje <ArrowUpRight size={16} aria-hidden="true"/></a></div></section>

<section id="pakiety" className="section pricing"><div className="container"><Reveal className="section-top"><div><div className="section-kicker">PRZEJRZYSTA OFERTA</div><h2>Wybierz stronę<br/><span className="gradient-text">na miarę Twojej firmy.</span></h2></div><p>Tworzymy strony internetowe w Chełmie i dla klientów z całej Polski. Wybierz punkt wyjścia — zakres i końcową wycenę ustalimy wspólnie.</p></Reveal><div className="pricing-grid">{packages.map((pkg,i)=><Reveal key={pkg.name} delay={i*.09}><article className={`pricing-card ${pkg.featured?'pricing-featured':''}`}><div className="pricing-card-top"><span className="pricing-name">{pkg.name}</span>{pkg.featured&&<span className="pricing-badge">POLECAMY</span>}</div><p className="pricing-lead">{pkg.lead}</p><div className="pricing-price"><span>od</span> {formatPrice(pkg.price)} <small>netto</small></div><div className="pricing-rule"/><ul>{pkg.features.map(f=><li key={f}><Check size={17} aria-hidden="true"/><span>{f}</span></li>)}</ul><a className={`btn ${pkg.featured?'primary':'secondary'} pricing-cta`} href={mailto('Zapytanie ZuForce — Pakiet '+pkg.name)}>Zapytaj o pakiet <ArrowUpRight size={18}/></a></article></Reveal>)}</div><p className="pricing-disclaimer">Podane ceny są cenami netto — do każdej ceny doliczany jest podatek VAT zgodnie z obowiązującymi przepisami. Wystawiamy faktury VAT. Ceny „od” są orientacyjne; ostateczna wycena zależy od zakresu projektu. Domena, hosting, dodatkowe integracje i późniejsza opieka są wyceniane osobno.</p></div></section>
<section id="o-mnie" className="section about"><div className="container about-grid"><Reveal><div className="about-visual"><div className="about-halo"/><img src="/mark.svg" alt="Symbol ZuForce" width={640} height={500} loading="lazy"/><span>DESIGN × TECHNOLOGY</span></div></Reveal><Reveal><div className="section-kicker">KTO STOI ZA ZUFORCE</div><h2>Techniczne podejście.<br/><span className="gradient-text">Kreatywne myślenie.</span></h2><p>ZuForce to połączenie wieloletniego doświadczenia w pracy z technologią i pasji do tworzenia nowoczesnych stron internetowych.</p><p>Doświadczenie z ekosystemem Salesforce nauczyło mnie dbałości o procesy, szczegóły i niezawodność. Dziś tę samą precyzję przenoszę do projektowania stron WWW.</p><div className="about-notes"><span><Check size={17}/> Indywidualne podejście</span><span><Check size={17}/> Autorski kod React</span><span><Check size={17}/> Dbałość o szczegóły</span></div></Reveal></div></section>
<FaqSection/>
<section id="kontakt" className="contact"><div className="container"><Reveal><div className="section-kicker">MASZ POMYSŁ?</div><h2>Stwórzmy coś<br/><span className="gradient-text">wyjątkowego.</span></h2><p>Prowadzisz firmę w Chełmie lub okolicach? Możemy porozmawiać osobiście albo zdalnie. Obsługujemy również klientów z całej Polski. Opowiedz nam o swoim projekcie.</p><a className="btn secondary contact-btn brief-home-link" href="/brief/">Wypełnij brief projektowy <ArrowRight size={19}/></a><a className="btn primary contact-btn" href={mailto('Nowy projekt WWW')}>Napisz do ZuForce <ArrowUpRight size={20}/></a><div className="contact-note">Kontakt: <a href={company.phoneHref}>{company.phone}</a> · <a href={'mailto:'+company.email}>{company.email}</a></div></Reveal></div></section></main>
<SiteFooter/></div>}
export default App;
