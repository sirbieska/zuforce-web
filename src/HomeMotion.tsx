import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

gsap.registerPlugin(ScrollTrigger);

export default function HomeMotion() {
  useEffect(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)', () => {
      const scroll = new Lenis({ lerp: 0.14, allowNestedScroll: true });
      const tick = (seconds: number) => scroll.raf(seconds * 1000);
      scroll.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(tick);

      for (const tags of document.querySelectorAll('#realizacje .case-tags')) {
        gsap.from(tags.children, {
          y: 10,
          duration: 0.45,
          stagger: 0.06,
          ease: 'power2.out',
          scrollTrigger: { trigger: tags, start: 'top 94%', once: true }
        });
      }

      return () => {
        gsap.ticker.remove(tick);
        scroll.destroy();
      };
    });
    return () => media.revert();
  }, []);
  return null;
}
