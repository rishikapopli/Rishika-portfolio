/*
 * The chapter's arrival: the introduction settles, then each entry as it is reached. The page
 * is complete as rendered, so with reduced motion none of this runs. Opacity only (not
 * visibility), so an entry can take focus before it has finished arriving.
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
      all('[data-hang]').forEach((item, i) =>
        gsap.from(item, { opacity: 0, y: 18, duration: 0.8, delay: i * 0.07, ease: 'power3.out', clearProps: 'all', scrollTrigger: { trigger: item, start: 'top 96%' } }),
      );
      all('[data-row]').forEach((row) =>
        gsap.from(row, { opacity: 0, y: 28, duration: 0.8, ease: 'power3.out', clearProps: 'all', scrollTrigger: { trigger: row, start: 'top 96%' } }),
      );
    }, el);
    return () => ctx.revert();
  }, [root, reduced]);
}
