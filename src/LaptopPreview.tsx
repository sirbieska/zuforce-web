import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Image as ImageIcon, MousePointer2 } from 'lucide-react';

type LaptopPreviewProps = {
  name: string;
  url: string;
  screenshot: string;
  theme: 'studio' | 'beauty';
};

const SITE_WIDTH = 1280;
const SITE_HEIGHT = 800;

export default function LaptopPreview({ name, url, screenshot, theme }: LaptopPreviewProps) {
  const screenRef = useRef<HTMLDivElement>(null);
  const [screenWidth, setScreenWidth] = useState(0);
  const [mode, setMode] = useState<'live' | 'image'>('live');

  useEffect(() => {
    const element = screenRef.current;
    if (!element) return;

    const measure = () => setScreenWidth(element.getBoundingClientRect().width);
    measure();

    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(measure);
      observer.observe(element);
      return () => observer.disconnect();
    }

    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  const scale = screenWidth / SITE_WIDTH;

  return (
    <div className={`laptop-preview laptop-preview--${theme}`}>
      <div className="laptop-device" aria-label={`Podgląd realizacji ${name} w laptopie`}>
        <div className="laptop-lid">
          <div className="laptop-camera" aria-hidden="true" />
          <div className="laptop-screen" ref={screenRef}>
            {mode === 'live' && screenWidth > 0 ? (
              <iframe
                title={`Przewijana strona ${name}`}
                src={url}
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                style={{
                  width: SITE_WIDTH,
                  height: SITE_HEIGHT,
                  transform: `scale(${scale})`,
                  transformOrigin: 'top left',
                }}
              />
            ) : (
              <img src={screenshot} loading="lazy" width={1600} height={900} alt={`Zrzut ekranu strony ${name}`} />
            )}
          </div>
        </div>
        <div className="laptop-base" aria-hidden="true"><span className="laptop-indent" /></div>
        <div className="laptop-shadow" aria-hidden="true" />
      </div>
      <div className="laptop-controls">
        <div className="laptop-controls-label">
          <span className="laptop-status-dot" aria-hidden="true" />
          {mode === 'live' ? 'PODGLĄD NA ŻYWO · PRZEWIJAJ W EKRANIE' : 'PODGLĄD ZDJĘCIA'}
        </div>
        <div className="laptop-controls-buttons" role="group" aria-label={`Tryb podglądu ${name}`}>
          <button type="button" aria-pressed={mode === 'live'} onClick={() => setMode('live')} title="Interaktywny podgląd strony">
            <MousePointer2 size={14} aria-hidden="true" /> <span>Na żywo</span>
          </button>
          <button type="button" aria-pressed={mode === 'image'} onClick={() => setMode('image')} title="Pokaż zrzut ekranu">
            <ImageIcon size={14} aria-hidden="true" /> <span>Zdjęcie</span>
          </button>
        </div>
      </div>
      <div className="laptop-assist">
        <span>Najedź kursorem na ekran i przewijaj stronę w środku laptopa.</span>
        <a href={url} target="_blank" rel="noopener noreferrer">Otwórz w nowej karcie <ExternalLink size={13} aria-hidden="true" /></a>
      </div>
    </div>
  );
}
