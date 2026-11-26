import { useLayoutEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from './useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

/**
 * The closing chapters' two entrances, once each:
 * [data-lines] — headline lines (marked [data-ln]) rise out of their masks;
 * [data-rise]  — a block lifts gently into place.
 * Only position and opacity move, so everything stays focusable and readable by assistive tech.
 */
export function useEditorialReveal(root: RefObject<HTMLElement | null>) {
  const reduced = useReducedMotion();
  useLayoutEffect(() => {
    const el = root.current;
    if (!el || reduced) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-lines]').forEach((h) => {
        gsap.from(h.querySelectorAll('[data-ln]'), { yPercent: 112, duration: 1.1, stagger: 0.1, ease: 'power4.out', clearProps: 'transform', scrollTrigger: { trigger: h, start: 'top 88%', once: true } });
      });
      gsap.utils.toArray<HTMLElement>('[data-rise]').forEach((n) => {
        gsap.from(n, { y: 26, opacity: 0, duration: 0.9, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: n, start: 'top 94%', once: true } });
      });
    }, el);
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => ctx.revert();
  }, [root, reduced]);
}
