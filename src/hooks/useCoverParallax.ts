import { useEffect, type RefObject } from 'react';
import { useReducedMotion } from './useReducedMotion';

/**
 * Pointer depth for every [data-depth] layer on the cover (the photographs keep
 * their own springs), and a pause on the idle loops while the cover is off screen.
 */
export function useCoverParallax(host: RefObject<HTMLElement | null>) {
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const watch = new IntersectionObserver(([entry]) => el.toggleAttribute('data-asleep', !entry.isIntersecting));
    watch.observe(el);
    return () => watch.disconnect();
  }, [host]);

  useEffect(() => {
    const el = host.current;
    if (!el || reduced || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const layers = [...el.querySelectorAll<HTMLElement>('[data-depth]')];
    const to = { x: 0, y: 0 };
    const at = { x: 0, y: 0 };
    let raf = 0;

    const frame = () => {
      at.x += (to.x - at.x) * 0.06;
      at.y += (to.y - at.y) * 0.06;
      layers.forEach((l) => {
        const d = Number(l.dataset.depth);
        l.style.transform = `translate3d(${(at.x * d).toFixed(2)}px, ${(at.y * d * 0.7).toFixed(2)}px, 0)`;
      });
      raf = Math.abs(to.x - at.x) + Math.abs(to.y - at.y) > 0.002 ? requestAnimationFrame(frame) : 0;
    };
    const move = (e: PointerEvent) => {
      if (el.hasAttribute('data-asleep')) return;
      to.x = (e.clientX / window.innerWidth - 0.5) * 2;
      to.y = (e.clientY / window.innerHeight - 0.5) * 2;
      if (!raf) raf = requestAnimationFrame(frame);
    };

    window.addEventListener('pointermove', move, { passive: true });
    return () => {
      window.removeEventListener('pointermove', move);
      if (raf) cancelAnimationFrame(raf);
      layers.forEach((l) => (l.style.transform = ''));
    };
  }, [host, reduced]);
}
