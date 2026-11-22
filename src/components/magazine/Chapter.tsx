import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

/** A chapter of the continuous portfolio. Scaffold only: the content is designed in its own pass. */
export default function Chapter({ id, n, title, note }: { id: string; n: string; title: string; note: string }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    const ctx = gsap.context(() => {
      const st = { trigger: el, start: 'top 75%' };
      gsap.from('.chapter__rule', { scaleX: 0, transformOrigin: 'left', duration: 1.4, ease: 'power3.inOut', scrollTrigger: st });
      gsap.from('.chapter__title > span > span', { yPercent: 115, duration: 1.2, ease: 'power4.out', scrollTrigger: st });
      gsap.from('.chapter__meta, .chapter__note', { opacity: 0, y: 16, duration: 1, delay: 0.3, stagger: 0.1, ease: 'power3.out', scrollTrigger: st });
    }, el);
    return () => ctx.revert();
  }, [reduced]);
  return (
    <section id={id} ref={ref} className="chapter" aria-label={title}>
      <div className="chapter__inner">
        <span className="chapter__rule" aria-hidden="true" />
        <p className="mono chapter__meta">Chapter {n} · {note}</p>
        <h2 className="chapter__title"><span><span>{title}</span></span></h2>
        <p className="mono chapter__note">[This chapter is next. Content to come.]</p>
      </div>
    </section>
  );
}
