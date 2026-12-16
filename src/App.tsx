import './studio-hero.css';
import LogoIntro from './LogoIntro';
import SplitText from './components/SplitText';
import AppPortfolio from './AppPortfolio';
import SignatureValueSection from './SignatureValueSection';
import LaptopPreview from './LaptopPreview';
import SiteFooter from './SiteFooter';
import './legal.css';
import {company, faq, formatPrice, mailto, packages} from './company';
import {landings} from './landings';
import {lazy, useCallback, useLayoutEffect, Suspense, useRef, useState} from 'react';
import {motion, useReducedMotion, useScroll, useSpring, useTransform} from 'framer-motion';
import {ArrowUpRight, ArrowRight, Code2, Gauge, Smartphone, Layers3, Menu, X, Check, Phone, Mail} from 'lucide-react';

const HomeMotion = lazy(() => import('./HomeMotion'));
const BeautyLanding = lazy(() => import('./BeautyLanding'));
const Brief = lazy(() => import('./Brief'));
const AuditPage = lazy(() => import('./AuditPage'));
const PrivacyPolicy = lazy(() => import('./PrivacyPolicy'));
const LandingPage = lazy(() => import('./LandingPage'));

const normalize = (path: string) => (path.replace(/\/+$/, '') || '/');

const services=[{icon:Code2,n:'01',title:'Strony internetowe',desc:'Autorskie strony, które wyróżniają markę i prowadzą użytkownika do kontaktu.'},{icon:Smartphone,n:'02',title:'Responsive by design',desc:'Perfekcyjne doświadczenie na telefonie, tablecie i dużym ekranie.'},{icon:Gauge,n:'03',title:'Szybkość i jakość',desc:'Przemyślana architektura, wydajność i dbałość o każdy detal.'},{icon:Layers3,n:'04',title:'Rozwój i opieka',desc:'Projekt gotowy na kolejne funkcje i rozwój Twojego biznesu.'}];
const process=[
 {n:'01',title:'Poznajemy Twój pomysł',desc:'Zaczynamy od rozmowy. Poznajemy Twoją firmę, klientów i cele. Tłumaczymy możliwości prostym językiem i wspólnie wybieramy najlepszy kierunek.'},
 {n:'02',title:'Projektujemy razem',desc:'Przygotowujemy koncepcję, układ i design. Pokazujemy postępy, zbieramy uwagi i dopracowujemy projekt, zanim zaczniemy wdrożenie.'},
 {n:'03',title:'Budujemy i wdrażamy',desc:'Tworzymy responsywną stronę, pomagamy w wyborze i zakupie domeny oraz hostingu, a potem przeprowadzamy publikację krok po kroku.'},
 {n:'04',title:'Testujemy i poprawiamy',desc:'Sprawdzamy stronę na telefonach i komputerach, weryfikujemy działanie formularzy i szybkość, poprawiamy błędy oraz nanosimy uzgodnione korekty.'},
 {n:'05',title:'Pomagamy być widocznym',desc:'Dbamy o techniczne podstawy SEO i podpowiadamy, jak rozwijać widoczność w Google. Pomagamy skonfigurować analitykę i zrozumieć statystyki odwiedzin.'},
 {n:'06',title:'Jesteśmy także po starcie',desc:'Po publikacji nie zostajesz sam. Oferujemy dalszy serwis, aktualizacje, pomoc techniczną i rozwój strony — na ustalonych wcześniej zasadach.'}
];
function Reveal({children,className='',delay=0}:{children:React.ReactNode,className?:string,delay?:number}){const reduce=useReducedMotion();return <motion.div className={className} initial={reduce?false:{opacity:0,y:28}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.14}} transition={{duration:.65,delay,ease:[.2,.7,.2,1]}}>{children}</motion.div>}

function ScrollJourney(){const ref=useRef<HTMLElement>(null);const {scrollYProgress}=useScroll({target:ref,offset:['start 75%','end 65%']});const progress=useSpring(scrollYProgress,{stiffness:90,damping:24});const scaleY=useTransform(progress,[0,1],[0,1]);return <section id="proces" className="section journey" ref={ref}><div className="container"><div className="section-kicker">OD POMYSŁU DO EFEKTU</div><h2>Każdy detal<br/><span className="gradient-text">ma znaczenie.</span></h2><p className="journey-lead">Prowadzimy Cię za rękę — od pierwszej rozmowy aż po uruchomienie i dalszą opiekę nad stroną. Wyjaśniamy każdy etap, doradzamy i dbamy o to, żebyś wiedział, co dzieje się z Twoim projektem.</p><div className="journey-layout"><div className="journey-track" aria-hidden="true"><motion.div style={{scaleY}} className="journey-fill"/></div><div className="journey-steps">{process.map((step,i)=><motion.article key={step.n} className="journey-step" initial={{opacity:.35,y:28}} whileInView={{opacity:1,y:0}} viewport={{amount:.6}} transition={{duration:.5}}><span className="journey-number">{step.n} / 06</span><div><h3>{step.title}</h3><p>{step.desc}</p></div><span className="journey-glyph">{['✦','◈','⌘','◇','◎','↗'][i]}</span></motion.article>)}</div></div></div></section>}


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


function MotionShowcase(){
 const reduce=useReducedMotion();
 const words=['POMYSŁ','PROJEKT','KOD','GOTOWA STRONA'];
 return <section id="studio-w-akcji" className="motion-showcase motion-showcase-v22" aria-label="Studio ZuForce w akcji — od pomysłu do gotowej strony">
  <div className="motion-showcase-glow" aria-hidden="true"/>
  <div className="container motion-showcase-content">
   <Reveal>
    <div className="section-kicker">STUDIO W AKCJI / TAK POWSTAJE ZUFORCE</div>
    <h2>Nie kolejny szablon.<br/><span className="gradient-text">Strona z charakterem.</span></h2>
    <p>Dobry projekt widać od pierwszej sekundy. Łączymy odważny wygląd z przemyślanym kodem — tak, by Twoja firma robiła świetne pierwsze wrażenie i zachęcała do kontaktu.</p>
    <div className="motion-showcase-actions">
      <a href="#realizacje" className="btn primary">Zobacz nasze realizacje <ArrowUpRight size={18}/></a>
      <a href="/brief/" className="motion-showcase-brief">Opowiedz o swoim pomyśle <ArrowRight size={16}/></a>
    </div>
    <div className="motion-showcase-trust"><span className="motion-showcase-trust-line" aria-hidden="true"/> ZOBACZ PRAWDZIWE PROJEKTY NIŻEJ</div>
   </Reveal>
   <div className="motion-video-frame">
     <video className="motion-video" autoPlay loop muted playsInline preload="metadata" aria-label="Film ZuForce: praca programisty nad nowoczesną stroną internetową" disablePictureInPicture>
       <source src="https://d2ol7oe51mr4n9.cloudfront.net/user_3KllUgA1BOFVg2HVHxrd3geMVxb/b3e12aef-df10-4492-972d-a4a552ba6728.mp4" type="video/mp4"/>
     </video>
     <div className="motion-video-caption"><span className="motion-video-led"/> ZUFORCE / DIGITAL WORKFLOW</div>
   </div>
  </div>
  <div className="motion-showcase-ticker" aria-label="Pomysł, projekt, kod, gotowa strona"><div className={reduce?'motion-showcase-track still':'motion-showcase-track'} aria-hidden="true">{[0,1].map(k=><span key={k}>{words.map(w=><span key={w}>{w}<i>✦</i></span>)}</span>)}</div></div>
 </section>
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
 const [menu,setMenu]=useState(false);
 return <div className="site vice-studio">{stage === 'intro' && <LogoIntro onFinish={startTravel}/>}
<header className="header"><div className="container nav"><a href="#top" aria-label="ZuForce — strona główna"><img src="/logo.svg" className="logo" alt="ZuForce" width={1000} height={250}/></a><nav className={menu?'navlinks open':'navlinks'} aria-label="Menu główne"><a onClick={()=>setMenu(false)} href="#uslugi">Usługi</a><a onClick={()=>setMenu(false)} href="/pozycjonowanie-chelm/">Pozycjonowanie</a><a onClick={()=>setMenu(false)} href="#studio-w-akcji">Studio w akcji</a><a onClick={()=>setMenu(false)} href="/audyt/">Darmowy audyt</a><a onClick={()=>setMenu(false)} href="#realizacje">Realizacje</a><a onClick={()=>setMenu(false)} href="#proces">Proces</a><a onClick={()=>setMenu(false)} href="#pakiety">Pakiety</a><a onClick={()=>setMenu(false)} href="#o-mnie">O mnie</a><a onClick={()=>setMenu(false)} href="#faq">FAQ</a><a onClick={()=>setMenu(false)} href="/brief/">Brief</a></nav><a className="nav-phone" href={company.phoneHref} aria-label={'Zadzwoń do ZuForce pod numer '+company.phone}><Phone size={17}/> <span>{company.phone}</span></a><a className="nav-cta nav-email" href={mailto('Zapytanie o stronę WWW')} aria-label="Napisz e-mail do ZuForce" title="Napisz e-mail"><Mail size={20}/></a><button className="mobile-menu" aria-label={menu?'Zamknij menu':'Otwórz menu'} aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button></div></header>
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
<MotionShowcase/><WebsitePlayground/><ScrollJourney/><section id="realizacje" className="section showcase"><div className="container"><Reveal className="section-top"><div><div className="section-kicker">WYBRANE REALIZACJE</div><h2>Strony i aplikacje<br/><span className="gradient-text">uszyte na miarę.</span></h2></div><p>Odkryj aplikacje do treningu i nauki oraz strony dwóch salonów z Chełma. Wybierz ekran i zobacz, jak działają nasze projekty.</p></Reveal>
<AppPortfolio/>
<Reveal><article className="case-study" aria-labelledby="case-studio-k-title"><div className="case-art case-art-laptop case-art-studiok"><div className="case-art-label">01 / Studio K Fryzjer</div><LaptopPreview name="Studio K Fryzjer" url="https://studiokfryzjer.pl/" screenshot="https://d2ol7oe51mr4n9.cloudfront.net/user_3KllUgA1BOFVg2HVHxrd3geMVxb/699fe9fa-727d-476b-a967-534304a88e44.png" theme="studio"/></div><div className="case-info"><div className="case-index">01 — OD POMYSŁU DO REALIZACJI</div><h3 id="case-studio-k-title">Studio K <span>Fryzjer</span></h3><p className="case-lead">Nowoczesna strona internetowa dla salonu fryzjerskiego, w której estetyka spotyka się z funkcjonalnością.</p><p>Od pierwszego pomysłu po gotową realizację — skupiliśmy się na eleganckiej prezentacji marki, wyrazistej typografii, przejrzystej nawigacji i doświadczeniu dopasowanym do różnych ekranów.</p><div className="case-tags"><span>Projekt WWW</span><span>UI / UX</span><span>Responsive design</span><span>Indywidualna koncepcja</span></div><a className="case-link" href="https://studiokfryzjer.pl/" target="_blank" rel="noopener noreferrer">Zobacz stronę na żywo <ArrowUpRight size={19}/></a></div></article></Reveal>
<Reveal><article className="case-study" aria-labelledby="case-ib-title"><div className="case-art case-art-laptop case-art-ib"><div className="case-art-label">02 / IB Brows & Lashes</div><LaptopPreview name="IB Brows & Lashes" url="https://ib-brows-lashes.netlify.app/" screenshot="https://d2ol7oe51mr4n9.cloudfront.net/user_3KllUgA1BOFVg2HVHxrd3geMVxb/f16caf00-3d86-40da-9bcc-19a1ce550fee.png" theme="beauty"/></div><div className="case-info"><div className="case-index">02 — OD PROJEKTU DO REZERWACJI</div><h3 id="case-ib-title">IB <span>Brows &amp; Lashes</span></h3><p className="case-lead">Elegancka strona dla salonu stylizacji brwi i rzęs oraz szkoleń w Chełmie.</p><p>Naturalna zieleń, złote detale i prezentacja efektów zabiegów. Zadbaliśmy o wygodny kontakt, rezerwację Booksy, interaktywne porównania przed/po i płynne animacje przy przewijaniu.</p><div className="case-tags"><span>HTML5</span><span>CSS3</span><span>JavaScript</span><span>Netlify</span></div><div className="case-tech-note">Lekka strona statyczna bez frameworka, z responsywnym układem, animacjami IntersectionObserver, suwakiem przed/po i integracją Booksy.</div><a className="case-link" href="https://ib-brows-lashes.netlify.app/" target="_blank" rel="noopener noreferrer">Zobacz stronę na żywo <ArrowUpRight size={19}/></a></div></article></Reveal>
</div></section>

<section id="pakiety" className="section pricing"><div className="container"><Reveal className="section-top"><div><div className="section-kicker">PRZEJRZYSTA OFERTA</div><h2>Wybierz stronę<br/><span className="gradient-text">na miarę Twojej firmy.</span></h2></div><p>Tworzymy strony internetowe w Chełmie i dla klientów z całej Polski. Wybierz punkt wyjścia — zakres i końcową wycenę ustalimy wspólnie.</p></Reveal><div className="pricing-grid">{packages.map((pkg,i)=><Reveal key={pkg.name} delay={i*.09}><article className={`pricing-card ${pkg.featured?'pricing-featured':''}`}><div className="pricing-card-top"><span className="pricing-name">{pkg.name}</span>{pkg.featured&&<span className="pricing-badge">POLECAMY</span>}</div><p className="pricing-lead">{pkg.lead}</p><div className="pricing-price"><span>od</span> {formatPrice(pkg.price)} <small>netto</small></div><div className="pricing-rule"/><ul>{pkg.features.map(f=><li key={f}><Check size={17} aria-hidden="true"/><span>{f}</span></li>)}</ul><a className={`btn ${pkg.featured?'primary':'secondary'} pricing-cta`} href={mailto('Zapytanie ZuForce — Pakiet '+pkg.name)}>Zapytaj o pakiet <ArrowUpRight size={18}/></a></article></Reveal>)}</div><p className="pricing-disclaimer">Podane ceny są cenami netto — do każdej ceny doliczany jest podatek VAT zgodnie z obowiązującymi przepisami. Wystawiamy faktury VAT. Ceny „od” są orientacyjne; ostateczna wycena zależy od zakresu projektu. Domena, hosting, dodatkowe integracje i późniejsza opieka są wyceniane osobno.</p></div></section>
<section id="o-mnie" className="section about"><div className="container about-grid"><Reveal><div className="about-visual"><div className="about-halo"/><img src="/mark.svg" alt="Symbol ZuForce" width={640} height={500} loading="lazy"/><span>DESIGN × TECHNOLOGY</span></div></Reveal><Reveal><div className="section-kicker">KTO STOI ZA ZUFORCE</div><h2>Techniczne podejście.<br/><span className="gradient-text">Kreatywne myślenie.</span></h2><p>ZuForce to połączenie wieloletniego doświadczenia w pracy z technologią i pasji do tworzenia nowoczesnych stron internetowych.</p><p>Doświadczenie z ekosystemem Salesforce nauczyło mnie dbałości o procesy, szczegóły i niezawodność. Dziś tę samą precyzję przenoszę do projektowania stron WWW.</p><div className="about-notes"><span><Check size={17}/> Indywidualne podejście</span><span><Check size={17}/> Autorski kod React</span><span><Check size={17}/> Dbałość o szczegóły</span></div></Reveal></div></section>
<FaqSection/>
<section id="kontakt" className="contact"><div className="container"><Reveal><div className="section-kicker">MASZ POMYSŁ?</div><h2>Stwórzmy coś<br/><span className="gradient-text">wyjątkowego.</span></h2><p>Prowadzisz firmę w Chełmie lub okolicach? Możemy porozmawiać osobiście albo zdalnie. Obsługujemy również klientów z całej Polski. Opowiedz nam o swoim projekcie.</p><a className="btn secondary contact-btn brief-home-link" href="/brief/">Wypełnij brief projektowy <ArrowRight size={19}/></a><a className="btn primary contact-btn" href={mailto('Nowy projekt WWW')}>Napisz do ZuForce <ArrowUpRight size={20}/></a><div className="contact-note">Kontakt: <a href={company.phoneHref}>{company.phone}</a> · <a href={'mailto:'+company.email}>{company.email}</a></div></Reveal></div></section></main>
<SiteFooter/><a className="floating-phone" href={company.phoneHref} aria-label={'Zadzwoń do ZuForce: '+company.phone} title={'Zadzwoń: '+company.phone}><Phone size={23}/><span className="floating-phone-label">Zadzwoń</span></a></div>}
export default App;
