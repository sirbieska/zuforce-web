import { lazy, Suspense, useEffect, useState } from 'react';

// A compact SVG is painted immediately. Three.js is never requested on mobile,
// nor by visitors who prefer reduced motion.
const LazyHeroScene = lazy(() => import('./HeroScene'));

function StaticMark() {
  return <img src="/mark.svg" alt="" className="experience-fallback" width={640} height={500}/>;
}

export default function HeroExperience() {
  const [canRender, setCanRender] = useState(false);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 700px)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer: number | undefined;

    const update = () => {
      window.clearTimeout(timer);
      if (desktop.matches && !reduced.matches) {
        // Leave the initial painting and text loading undisturbed.
        timer = window.setTimeout(() => {
          const probe = document.createElement('canvas').getContext('webgl2');
          if (probe) {
            probe.getExtension('WEBGL_lose_context')?.loseContext();
            setCanRender(true);
          }
        }, 1200);
      } else {
        setCanRender(false);
      }
    };
    update();
    desktop.addEventListener('change', update);
    reduced.addEventListener('change', update);
    return () => {
      window.clearTimeout(timer);
      desktop.removeEventListener('change', update);
      reduced.removeEventListener('change', update);
    };
  }, []);

  return <div className="experience-wrap" role="img"
    aria-label="Animowany symbol ZuForce w przestrzennej scenie 3D">
    <div className="experience-stage">
      {canRender
        ? <Suspense fallback={<StaticMark/>}><LazyHeroScene/></Suspense>
        : <StaticMark/>}
      <div className="experience-caption" aria-hidden="true">
        INTERACTIVE BRAND EXPERIENCE <span>✦</span> MOVE YOUR CURSOR
      </div>
    </div>
  </div>;
}
