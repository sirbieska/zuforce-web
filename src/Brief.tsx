import {useState, type FormEvent} from 'react';
import {ArrowLeft, CheckCircle2, Send} from 'lucide-react';
import {company} from './company';
import SiteFooter from './SiteFooter';
import './legal.css';

const goals=['Więcej rezerwacji i zapytań','Pokazanie oferty i realizacji','Promocja szkoleń i kursów','Budowanie profesjonalnego wizerunku','Sprzedaż produktów / usług online','Nie wiem — proszę o propozycję'];
const styles=['Elegancki / luksusowy','Minimalistyczny / przejrzysty','Nowoczesny / dynamiczny','Naturalny / przyjazny','Nie wiem — proszę o propozycję'];
const colors=['Zielony','Beżowy / kremowy','Czarny','Biały','Różowy','Niebieski','Inny / do ustalenia'];
const sections=['O firmie','Oferta i cennik','Galeria realizacji','Opinie klientów','Szkolenia / kursy','FAQ','Kontakt i lokalizacja','Blog / aktualności'];
const contact=['Booksy lub inny system rezerwacji','Telefon / WhatsApp','Formularz kontaktowy','Proszę o propozycję'];
const extras=['Mapa dojazdu','Galeria zdjęć','Rezerwacje online','Wersja wielojęzyczna','Blog','Integracja z social media','Sklep / płatności','Nie wiem'];
type Values=Record<string,string>;
const Field=({title,children,hint}:{title:string,children:React.ReactNode,hint?:string})=><div className="brief-field"><h3>{title}</h3>{hint&&<p className="brief-hint">{hint}</p>}{children}</div>;

export default function Brief(){
 const [v,setV]=useState<Values>(():Values=>{if(typeof window==='undefined')return {};const params=new URLSearchParams(window.location.search);const audited=params.get('audyt');const grade=params.get('wynik');if(!audited||audited.length>450)return {};let valid=false;try{const target=new URL(audited);valid=['https:','http:'].includes(target.protocol);}catch{}if(!valid)return {};const suffix=grade&&/^\d{1,3}$/.test(grade)?' (wynik techniczny: '+grade+'/100).':'';return {domena:audited,uwagi:'Proszę o niezobowiązującą wycenę modernizacji na podstawie audytu ZuForce'+suffix};});
 const [sending,setSending]=useState(false);
 const [status,setStatus]=useState<'idle'|'ok'|'error'>('idle');
 const set=(k:string,value:string)=>setV(p=>({...p,[k]:value}));
 const toggle=(k:string,item:string)=>{const items=(v[k]||'').split(' | ').filter(Boolean);set(k,(items.includes(item)?items.filter(x=>x!==item):[...items,item]).join(' | '));};
 const text=(k:string,placeholder:string,required=false,rows=0)=>rows
  ? <textarea className="brief-input" name={k} value={v[k]||''} onChange={e=>set(k,e.target.value)} placeholder={placeholder} required={required} rows={rows}/>
  : <input className="brief-input" name={k} value={v[k]||''} onChange={e=>set(k,e.target.value)} placeholder={placeholder} required={required}/>;
 const choices=(k:string,items:string[],multi=false)=> <div className="brief-options">{items.map(item=><label key={item} className={'brief-option '+((multi?(v[k]||'').split(' | ').includes(item):v[k]===item)?'selected':'')}><input type={multi?'checkbox':'radio'} name={k} value={item} checked={multi?(v[k]||'').split(' | ').includes(item):v[k]===item} onChange={()=>multi?toggle(k,item):set(k,item)}/><span>{item}</span></label>)}</div>;
 async function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault();setSending(true);setStatus('idle');
  const form=e.currentTarget;
  const payload=new URLSearchParams();
  payload.set('form-name','brief-projektowy');
  for(const [key,value] of Object.entries(v))payload.set(key,value);
  payload.set('bot-field','');
  try{
   const res=await fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:payload.toString()});
   if(!res.ok)throw new Error('Błąd wysyłki');
   setStatus('ok');form.scrollIntoView({behavior:'smooth',block:'start'});
  }catch{setStatus('error');}
  finally{setSending(false);}
 }
 return <div className="brief-page">
  <header className="brief-header"><div className="container brief-header-inner"><a href="/" aria-label="Strona główna ZuForce"><img src="/logo.svg" alt="ZuForce" width={1000} height={250}/></a><a className="brief-back" href="/"><ArrowLeft size={17}/> Wróć do strony</a></div></header>
  <main className="brief-main"><div className="container brief-container">
   <div className="brief-intro"><span className="section-kicker">POZNAJMY TWÓJ PROJEKT</span><h1>Brief projektowy.<br/><span className="gradient-text">Twoja nowa strona WWW.</span></h1><p>Opowiedz nam o swojej firmie i oczekiwaniach. Wypełnienie zajmuje około 5–10 minut. Jeśli nie znasz odpowiedzi — wybierz „proszę o propozycję”.</p><div className="brief-estimate">✦ Bez zobowiązań · ✦ 5–10 minut · ✦ Indywidualne podejście</div></div>
   <form className="brief-form" name="brief-projektowy" onSubmit={submit}>
    <div className="brief-group"><span className="brief-step">01 / KONTAKT I FIRMA</span>
     <Field title="Jak nazywa się Twoja firma? *">{text('firma','Nazwa firmy',true)}</Field>
     <Field title="Czym zajmuje się Twoja firma? *">{text('branza','Np. salon kosmetyczny, usługi remontowe, trener personalny...',true,3)}</Field>
     <div className="brief-two"><Field title="Imię i nazwisko *">{text('imie','Jak możemy się do Ciebie zwracać?',true)}</Field><Field title="Adres e-mail *"><input className="brief-input" type="email" name="email" required placeholder="twoj@email.pl" value={v.email||''} onChange={e=>set('email',e.target.value)}/></Field></div>
     <Field title="Telefon kontaktowy (opcjonalnie)"><input className="brief-input" type="tel" name="telefon" value={v.telefon||''} onChange={e=>set('telefon',e.target.value)} placeholder="+48 ..."/></Field>
    </div>
    <div className="brief-group"><span className="brief-step">02 / CEL I WYGLĄD</span>
     <Field title="Jaki jest najważniejszy cel strony?" hint="Wybierz jedną odpowiedź.">{choices('cel',goals)}</Field>
     <Field title="Jaki styl strony najbardziej Ci odpowiada?">{choices('styl',styles)}</Field>
     <Field title="Jakie kolory chcesz zobaczyć na stronie?" hint="Możesz wybrać kilka.">{choices('kolory',colors,true)}</Field>
     <Field title="Czy są strony, które Ci się podobają?">{text('inspiracje','Wklej linki i napisz, co Ci się w nich podoba',false,3)}</Field>
    </div>
    <div className="brief-group"><span className="brief-step">03 / ZAWARTOŚĆ I FUNKCJE</span>
     <Field title="Jaki układ strony preferujesz?">{choices('uklad',['Jedna długa strona','Kilka osobnych podstron','Nie wiem — proszę o propozycję'])}</Field>
     <Field title="Co powinno znaleźć się na stronie?" hint="Zaznacz wszystkie pasujące elementy.">{choices('sekcje',sections,true)}</Field>
     <Field title="Jak klienci mają się kontaktować lub umawiać?">{choices('kontakt',contact,true)}</Field>
     <Field title="Jakie dodatkowe funkcje Cię interesują?">{choices('funkcje',extras,true)}</Field>
     <Field title="Czy masz zdjęcia, logo i opisy usług?">{choices('materialy',['Tak, mam wszystko','Mam część materiałów','Nie mam jeszcze materiałów'])}</Field>
     <Field title="Czy masz już domenę lub obecną stronę WWW?">{text('domena','Podaj adres, jeśli już istnieje')}</Field>
    </div>
    <div className="brief-group"><span className="brief-step">04 / REALIZACJA</span>
     <Field title="Kiedy strona powinna być gotowa?">{choices('termin',['Jak najszybciej','W ciągu miesiąca','W ciągu 2–3 miesięcy','Nie mam konkretnego terminu'])}</Field>
     <Field title="Jaki budżet planujesz na stronę?" hint="Orientacyjnie — pomoże dobrać odpowiedni zakres.">{choices('budzet',['Do 1 000 zł netto','1 000–2 000 zł netto','2 000–4 000 zł netto','Powyżej 4 000 zł netto','Chcę najpierw poznać wycenę'])}</Field>
     <Field title="Kto będzie akceptował projekt i przekazywał materiały?">{text('decyzje','Np. właściciel firmy, manager')}</Field>
     <Field title="Dodatkowe pomysły, oczekiwania i ważne informacje">{text('uwagi','Opisz wszystko, co warto wiedzieć o Twojej wymarzonej stronie...',false,5)}</Field>
    </div>
    <div className="brief-submit-area"><label className="brief-consent"><input type="checkbox" required/> <span>Wyrażam zgodę na kontakt w sprawie mojego zapytania. Podane dane zostaną wykorzystane wyłącznie do obsługi zgłoszenia, zgodnie z <a href="/polityka-prywatnosci/" target="_blank" rel="noopener">polityką prywatności</a>. *</span></label>
     {status==='ok'?<div className="brief-success" role="status"><CheckCircle2 size={24}/> Dziękujemy! Brief został wysłany. Odezwiemy się po zapoznaniu się z odpowiedziami.</div>:<><button className="btn primary brief-submit" type="submit" disabled={sending}>{sending?'Wysyłanie...':'Wyślij brief projektowy'} <Send size={18}/></button>{status==='error'&&<p className="brief-error" role="alert">Nie udało się wysłać briefu. Spróbuj ponownie lub napisz na <a href={'mailto:'+company.email}>{company.email}</a>.</p>}</>}
     <p className="brief-footnote">Wysłanie briefu nie oznacza zamówienia usługi ani obowiązku zapłaty.</p>
    </div>
   </form>
  </div></main>
  <SiteFooter/>
 </div>;
}

