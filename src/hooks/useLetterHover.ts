import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { useReducedMotion } from './useReducedMotion';

/**
 * Letters of RISHIKA and POPLI react to the pointer as a ripple:
 * the letter under the cursor rises the most, neighbours follow a beat
 * later with smaller lift, a slight tilt away from the cursor and a hint of
 * scale. Only for fine pointers; touch keeps the entrance only.
 */
export function useLetterHover(root: RefObject<HTMLElement | null>) {
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = root.current;
    if (!el || reduced || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const title = el.querySelector<HTMLElement>('.masthead');
    if (!title) return;

    const letters = [...title.querySelectorAll<HTMLElement>('.ltr')];
    let raf = 0;
    let pt = { x: 0, y: 0 };

    const apply = (now: number) => {
      raf = 0;
      if (el.dataset.motion !== 'done') return;
      const unit = parseFloat(getComputedStyle(title).fontSize) / 195; // scales with the wordmark
      const R = 235 * unit;
      letters.forEach((l, i) => {
        const b = l.getBoundingClientRect();
        const cx = b.left + b.width / 2 - (gsap.getProperty(l, 'x') as number);
        const cy = b.top + b.height / 2 - (gsap.getProperty(l, 'y') as number);
        const dx = cx - pt.x;
        const d = Math.hypot(dx, cy - pt.y);
        const w = Math.max(0, 1 - d / R) ** 2;
        const side = Math.max(-1, Math.min(1, dx / (R * 0.55)));
        const resting = w === 0 && !gsap.getProperty(l, 'y');
        if (resting) return;
        gsap.to(l, {
          x: side * w * 9 * unit,
          y: -w * 14 * unit + Math.sin(i * 0.9 + now / 170) * w * 2.2 * unit, // faint undulation
          rotation: side * w * 4,
          scale: 1 + w * 0.05,
          duration: 0.75,
          delay: Math.min(0.14, (d / R) * 0.14), // ripple: farther letters answer later
          ease: 'power3.out',
          overwrite: 'auto',
        });
      });
    };

    const onMove = (e: PointerEvent) => {
      pt = { x: e.clientX, y: e.clientY };
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const onLeave = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      gsap.to(letters, {
        x: 0, y: 0, rotation: 0, scale: 1,
        duration: 1.05, ease: 'power3.out',
        stagger: { each: 0.035, from: 'center' },
        overwrite: 'auto',
      });
    };

    title.addEventListener('pointermove', onMove);
    title.addEventListener('pointerleave', onLeave);
    return () => {
      title.removeEventListener('pointermove', onMove);
      title.removeEventListener('pointerleave', onLeave);
      if (raf) cancelAnimationFrame(raf);
      gsap.killTweensOf(letters);
    };
  }, [reduced, root]);
}
