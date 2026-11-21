import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';
import './logo-intro.css';

const fragments = Array.from({ length: 20 }, (_, i) => {
  const column = Math.floor(i / 2) % 5;
  const row = Math.floor(i / 10);
  const x = column * 20;
  const y = row * 50;
  const points = i % 2
    ? [[x + 20, y], [x + 20, y + 50], [x, y + 50]]
    : [[x, y], [x + 20, y], [x, y + 50]];
  return {
    clipPath: 'polygon(' + points.map(([a, b]) => a + '% ' + b + '%').join(', ') + ')',
    '--dx': (column - 2 + (i % 2 ? 0.3 : -0.3)) * 16 + 'vw',
    '--dy': (row ? 1 : -1) * (18 + (i * 7) % 25) + 'vh',
    '--spin': ((i * 23) % 99 - 49) + 'deg',
    '--delay': 680 + (i * 37) % 170 + 'ms'
  } as CSSProperties;
});

export default function LogoIntro({ onFinish }: { onFinish: () => void }) {
  const [visible, setVisible] = useState(() =>
    !window.location.hash && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  useEffect(() => {
    if (!visible) {
      onFinish();
      return;
    }
    const dismiss = () => setVisible(false);
    const timeout = window.setTimeout(dismiss, 1900);
    window.addEventListener('keydown', dismiss);
    window.addEventListener('pointerdown', dismiss);
    window.addEventListener('wheel', dismiss, { passive: true });
    return () => {
      window.clearTimeout(timeout);
      window.removeEventListener('keydown', dismiss);
      window.removeEventListener('pointerdown', dismiss);
      window.removeEventListener('wheel', dismiss);
    };
  }, [visible, onFinish]);
  if (!visible) return null;
  return <div className="zf-intro" aria-hidden="true">
    <div className="zf-intro-logo">
      <img src="/logo.svg" alt="" width="1000" height="250" />
      {fragments.map((style, i) => <span key={i} style={style} />)}
    </div>
  </div>;
}
