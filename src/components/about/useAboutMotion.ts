/*
 * The spread is laid down once: the paper piece by piece, then the words, then the pen
 * marks. The page is complete as rendered, so with reduced motion none of this runs.
 */
import { useLayoutEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useAboutMotion(root: RefObject<HTMLElement | null>, reduced: boolean) {
  useLayoutEffect(() => {
    const el = root.current;
    if (!el || reduced) return;
    const all = (s: string) => gsap.utils.toArray<HTMLElement>(s, el);

    const ctx = gsap.context(() => {
      const collage = el.querySelector<HTMLElement>('.ab-collage')!;
      all('[data-lay]').forEach((n, i) =>
        gsap.from(n, { opacity: 0, y: 30, rotation: i % 2 ? 6 : -6, duration: 0.95, delay: Number(n.dataset.lay), ease: 'power3.out', clearProps: 'all', scrollTrigger: { trigger: collage, start: 'top 85%' } }),
      );
      all('[data-rise]').forEach((n) =>
        gsap.from(n, { opacity: 0, y: 18, duration: 0.9, delay: Number(n.dataset.rise), ease: 'power3.out', clearProps: 'opacity,transform', scrollTrigger: { trigger: n, start: 'top 97%' } }),
      );
      all('[data-draw]').forEach((n) => {
        n.setAttribute('pathLength', '1');
        const svg = (n as unknown as SVGPathElement).ownerSVGElement!;
        gsap.fromTo(n, { strokeDasharray: 1.01, strokeDashoffset: 1.01, opacity: 0 }, { strokeDashoffset: 0, opacity: 1, duration: 1.2, delay: Number(n.getAttribute('data-draw')), ease: 'power2.inOut', clearProps: 'all', scrollTrigger: { trigger: svg.parentElement!, start: 'top 96%' } });
      });
    }, el);

    return () => ctx.revert();
  }, [root, reduced]);
}
