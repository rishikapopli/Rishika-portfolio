import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { OPENING, type ChapterId } from '../../data/beyond';
import Canvas from './Canvas';
import CaseStudy from './CaseStudy';
import '../../styles/beyond.css';

gsap.registerPlugin(ScrollTrigger);

/** Chapter 04: "Beyond the Code". One continuous canvas; each chapter opens into its own full-screen story. */
export default function BeyondSection() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [study, setStudy] = useState<{ id: ChapterId; from: DOMRect | null } | null>(null);
  const returnTo = useRef<HTMLElement | null>(null);

  // a chapter grows out of all of its tiles together
  const groupRect = (id: ChapterId, fallback: HTMLElement) => {
    const rs = [...document.querySelectorAll<HTMLElement>(`[data-ch="${id}"]`)].map((n) => n.getBoundingClientRect());
    if (!rs.length) return fallback.getBoundingClientRect();
    const l = Math.min(...rs.map((r) => r.left)), tp = Math.min(...rs.map((r) => r.top));
    return new DOMRect(l, tp, Math.max(...rs.map((r) => r.right)) - l, Math.max(...rs.map((r) => r.bottom)) - tp);
  };
  const open = useCallback((id: ChapterId, from: HTMLElement) => {
    returnTo.current = document.querySelector<HTMLElement>(`[data-card="${id}"]`) ?? from;
    setStudy({ id, from: groupRect(id, from) });
  }, []);
  const close = useCallback(() => {
    setStudy(null);
    requestAnimationFrame(() => returnTo.current?.focus?.({ preventScroll: true }));
  }, []);
  const navigate = useCallback((id: ChapterId) => {
    returnTo.current = document.querySelector<HTMLElement>(`[data-card="${id}"]`);
    setStudy((s) => (s ? { ...s, id } : s));
  }, []);

  // while Beyond fills the screen the page grain is lifted so the colour stays clean
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => document.documentElement.classList.toggle('bd-in-view', e.isIntersecting), { rootMargin: '-30% 0px -30% 0px' });
    io.observe(el);
    return () => { io.disconnect(); document.documentElement.classList.remove('bd-in-view'); };
  }, []);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el || reduced) return;
    const ctx = gsap.context(() => {
      // a quiet, ordered opening: atmosphere, title, introduction, the three chapters, then their pictures
      const tr = { trigger: '.bd-opening', start: 'top 92%', once: true };
      gsap.from('.bd-atmos', { opacity: 0, duration: 1.6, ease: 'power2.out', scrollTrigger: tr });
      gsap.from('.bd-title [data-ln]', { yPercent: 108, duration: 1.4, stagger: 0.14, delay: 0.5, ease: 'power4.out', scrollTrigger: tr });
      gsap.from('.bd-intro > *', { opacity: 0, y: 14, duration: 1.1, stagger: 0.12, delay: 1.3, ease: 'power2.out', clearProps: 'opacity,transform', scrollTrigger: tr });
      gsap.from('.bd-world', { opacity: 0, y: 44, duration: 1.2, stagger: 0.22, delay: 1.7, ease: 'power3.out', clearProps: 'opacity,transform', scrollTrigger: tr });
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((m, i) => {
        const img = m.querySelector('img');
        gsap.fromTo(m, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 1.3, delay: 2.3 + i * 0.1, ease: 'power3.inOut', clearProps: 'clipPath', scrollTrigger: tr });
        if (img) gsap.fromTo(img, { scale: 1.14 }, { scale: 1, duration: 1.8, delay: 2.3 + i * 0.1, ease: 'power3.out', clearProps: 'transform', scrollTrigger: tr });
      });
    }, el);
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section id="beyond" ref={root} className={`bd${reduced ? ' is-still' : ''}`} aria-label={OPENING.title}>
      <div className="bd-atmos" aria-hidden="true" />
      <div className="bd-wrap">
        <Canvas open={open} />
      </div>
      {study && <CaseStudy id={study.id} from={study.from} reduced={reduced} onNavigate={navigate} onClose={close} />}
    </section>
  );
}
