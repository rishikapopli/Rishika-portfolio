/*
 * The chapter's arrival: the title rises and the index and stage come up as they are reached.
 * Changing project is animated in CSS. The page is complete as rendered, so with reduced motion
 * none of this runs.
 */
import { useLayoutEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useProjectsMotion(root: RefObject<HTMLElement | null>, reduced: boolean) {
  useLayoutEffect(() => {
    const el = root.current;
    if (!el || reduced) return;
    const ctx = gsap.context(() => {
      const all = (s: string) => gsap.utils.toArray<HTMLElement>(s);
      all('[data-title]').forEach((line, i) =>
        gsap.from(line, { yPercent: 112, duration: 1.2, delay: i * 0.12, ease: 'power4.out', scrollTrigger: { trigger: '.pj-title', start: 'top 90%' } }),
      );
      all('[data-hang]').forEach((item, i) =>
        gsap.from(item, { autoAlpha: 0, y: 24, duration: 0.9, delay: 0.15 + i * 0.1, ease: 'power3.out', scrollTrigger: { trigger: item, start: 'top 96%' } }),
      );
      gsap.from('.pj-theatre', { autoAlpha: 0, y: 40, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.pj-theatre', start: 'top 88%' } });
    }, el);
    return () => ctx.revert();
  }, [root, reduced]);
}
