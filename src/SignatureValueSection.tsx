import { useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import { ArrowUpRight, MousePointer2, Sparkles } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

const reasons = [
  {
    number: '01',
    title: 'Przyciąga właściwych klientów',
    description: 'Wyrazisty wygląd sprawia, że Twoja firma wyróżnia się już przy pierwszym kontakcie.',
  },
  {
    number: '02',
    title: 'Ułatwia podjęcie decyzji',
    description: 'Proste komunikaty, czytelna oferta i wyraźne przyciski prowadzą do rozmowy, telefonu lub rezerwacji.',
  },
  {
    number: '03',
    title: 'Działa dobrze na każdym ekranie',
    description: 'Dopracowujemy szybkość, dostępność i wygodę korzystania — szczególnie na telefonie.',
  },
];

export default function SignatureValueSection() {
  const stageRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [effectEnabled, setEffectEnabled] = useState(true);
  const active = effectEnabled && !reducedMotion;

  const resetPosition = () => {
    const stage = stageRef.current;
    if (!stage) return;
    stage.style.setProperty('--signature-x', '55%');
    stage.style.setProperty('--signature-y', '44%');
    stage.style.setProperty('--signature-rotate-x', '0deg');
    stage.style.setProperty('--signature-rotate-y', '0deg');
  };

  const moveSpotlight = (event: PointerEvent<HTMLDivElement>) => {
    if (!active || event.pointerType === 'touch') return;
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    const y = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
    stage.style.setProperty('--signature-x', `${(x * 100).toFixed(1)}%`);
    stage.style.setProperty('--signature-y', `${(y * 100).toFixed(1)}%`);
    stage.style.setProperty('--signature-rotate-x', `${((.5 - y) * 5).toFixed(2)}deg`);
    stage.style.setProperty('--signature-rotate-y', `${((x - .5) * 6).toFixed(2)}deg`);
  };

  return (
    <section className="statement signature-value" id="podejscie" aria-labelledby="signature-heading">
      <div className="container">
        <motion.div
          className="signature-intro"
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: .25 }}
          transition={{ duration: .65 }}
        >
          <div className="section-kicker">POZNAJ NASZE PODEJŚCIE / WIĘCEJ NIŻ ŁADNY WYGLĄD</div>
          <h2 id="signature-heading">Dobry design przyciąga.<br/><span className="muted">Świetny kod zatrzymuje.</span></h2>
          <p className="signature-intro-lead">Twoja strona to często pierwszy kontakt klienta z firmą. Powinna nie tylko robić wrażenie — musi jasno pokazywać, co oferujesz i dlaczego warto się odezwać.</p>
        </motion.div>

        <div className="signature-layout">
          <div className="signature-reasons">
            <div className="signature-reasons-label"><span className="signature-cross" aria-hidden="true">✳</span> CO ZYSKUJE TWOJA FIRMA</div>
            {reasons.map((reason, index) => (
              <motion.article
                key={reason.number}
                className="signature-reason"
                initial={reducedMotion ? false : { opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: .3 }}
                transition={{ duration: .5, delay: index * .1 }}
              >
                <span className="signature-reason-number">{reason.number} /</span>
                <div><h3>{reason.title}</h3><p>{reason.description}</p></div>
                <ArrowUpRight aria-hidden="true" size={17}/>
              </motion.article>
            ))}
            <a className="signature-text-link" href="#realizacje">Zobacz to na prawdziwych projektach <ArrowUpRight size={17} aria-hidden="true"/></a>
          </div>

          <motion.div
            className="signature-demo"
            initial={reducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: .2 }}
            transition={{ duration: .75, delay: .16 }}
          >
            <div className="signature-demo-top">
              <div><span className="signature-demo-kicker">ZUFORCE / INTERACTIVE LAB</span><h3>Detal, który robi różnicę.</h3></div>
              <span className="signature-demo-live"><span aria-hidden="true"/> LIVE DEMO</span>
            </div>
            <div
              ref={stageRef}
              className={`signature-stage ${active ? 'signature-stage-active' : 'signature-stage-static'}`}
              onPointerMove={moveSpotlight}
              onPointerLeave={resetPosition}
              aria-label="Interaktywny podgląd demonstracyjnej strony reagujący na ruch kursora"
            >
              <div className="signature-stage-grid" aria-hidden="true" />
              <div className="signature-spotlight" aria-hidden="true" />
              <div className="signature-browser">
                <div className="signature-browser-bar">
                  <span className="signature-dots" aria-hidden="true"><i/><i/><i/></span>
                  <span>studio-demo.pl</span>
                  <span className="signature-bar-mark">↗</span>
                </div>
                <div className="signature-browser-body">
                  <div className="signature-browser-nav">
                    <strong>NOVA<span>✦</span></strong><span>STUDIO / KONCEPCJA</span>
                  </div>
                  <div className="signature-browser-copy">
                    <span className="signature-browser-eyebrow"><span aria-hidden="true">✧</span> TWOJA MARKA W CENTRUM UWAGI</span>
                    <h4>Niech zrobi<br/><em>wrażenie.</em></h4>
                    <p>Przemyślana estetyka. Detal, który reaguje na Ciebie.</p>
                    <a href="#realizacje" className="signature-browser-cta">Zobacz realizacje <ArrowUpRight size={15} aria-hidden="true"/></a>
                  </div>
                  <div className="signature-orb" aria-hidden="true"><span/><span/><i/></div>
                  <div className="signature-browser-bottom"><span>DESIGN THAT CONNECTS</span><span>01 / 03</span></div>
                </div>
              </div>
            </div>
            <div className="signature-demo-footer">
              <span className="signature-demo-hint"><MousePointer2 size={15} aria-hidden="true"/> {active ? 'Porusz kursorem po podglądzie' : 'Efekt animacji jest wyłączony'}</span>
              <button
                className="signature-demo-toggle"
                type="button"
                aria-pressed={effectEnabled}
                onClick={() => { setEffectEnabled(value => !value); resetPosition(); }}
                disabled={Boolean(reducedMotion)}
              >
                <Sparkles size={15} aria-hidden="true"/> {reducedMotion ? 'Ruch ograniczony' : effectEnabled ? 'Wyłącz efekt' : 'Włącz efekt'}
              </button>
            </div>
            <p className="signature-demo-note">To demonstracja efektu świetlnego i ruchu 3D — podobne interakcje możemy dopasować do charakteru Twojej marki. Nie jest to realizacja klienta.</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
