import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { useReducedMotion } from './useReducedMotion';
import { addLetterSequence } from './useCoverIntro';

/**
 * Letters of RISHIKA and POPLI react to the pointer as a ripple:
 * the letter under the cursor rises and turns the most, neighbours follow a beat
 * later, and the pale echo behind pulls the other way to open up some depth.
 * A click shuffles the name: it crowds together and springs back.
 * Only for fine pointers; touch keeps the entrance only.
 */
export function useLetterHover(root: RefObject<HTMLElement | null>) {
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = root.current;
    if (!el || reduced || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const title = el.querySelector<HTMLElement>('.masthead');
    if (!title) return;

    const letters = [...title.querySelectorAll<HTMLElement>('.ltr')];
    const echoes = [...el.querySelectorAll<HTMLElement>('.cv-echo .ltr-e')];
    let raf = 0;
    let pt = { x: 0, y: 0 };
    let shuffle: gsap.core.Timeline | null = null;

    const apply = (now: number) => {
      raf = 0;
      if (el.dataset.motion !== 'done' || shuffle) return;
      const unit = parseFloat(getComputedStyle(title).fontSize) / 195; // scales with the wordmark
      const R = 235 * unit;
      letters.forEach((l, i) => {
        const b = l.getBoundingClientRect();
        const cx = b.left + b.width / 2 - (gsap.getProperty(l, 'x') as number);
        const cy = b.top + b.height / 2 - (gsap.getProperty(l, 'y') as number);
        const dx = cx - pt.x;
        const dy = cy - pt.y;
        const d = Math.hypot(dx, dy);
        const w = Math.max(0, 1 - d / R) ** 2;
        const side = Math.max(-1, Math.min(1, dx / (R * 0.55)));
        const resting = w === 0 && !gsap.getProperty(l, 'y');
        if (resting) return;
        const delay = Math.min(0.14, (d / R) * 0.14); // ripple: farther letters answer later
        gsap.to(l, {
          x: side * w * 9 * unit,
          y: -w * 18 * unit + Math.sin(i * 0.9 + now / 170) * w * 2.2 * unit, // faint undulation
          rotation: side * w * 5,
          rotationY: side * w * 26,
          rotationX: Math.max(-1, Math.min(1, dy / R)) * w * 18,
          transformPerspective: 800,
          scale: 1 + w * 0.06,
          duration: 0.75,
          delay,
          ease: 'power3.out',
          overwrite: 'auto',
        });
        if (echoes[i]) {
          gsap.to(echoes[i], { x: -side * w * 14 * unit, y: w * 16 * unit, rotation: -side * w * 7, scale: 1 + w * 0.03, duration: 1.05, delay, ease: 'power3.out', overwrite: 'auto' });
        }
      });
    };

    const settle = () => {
      gsap.to([...letters, ...echoes], {
        x: 0, y: 0, rotation: 0, rotationX: 0, rotationY: 0, scale: 1,
        duration: 1.05, ease: 'power3.out',
        stagger: { each: 0.02, from: 'center' },
        overwrite: 'auto',
      });
    };

    const onMove = (e: PointerEvent) => {
      pt = { x: e.clientX, y: e.clientY };
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const onLeave = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      if (!shuffle) settle();
    };
    const onClick = () => {
      if (el.dataset.motion !== 'done' || shuffle) return;
      gsap.killTweensOf([...letters, ...echoes]);
      shuffle = gsap.timeline({ onComplete: () => { shuffle = null; } });
      addLetterSequence(shuffle, letters, 0, 'rest');
      addLetterSequence(shuffle, echoes, 0.08, 'rest');
    };

    title.addEventListener('pointermove', onMove);
    title.addEventListener('pointerleave', onLeave);
    title.addEventListener('click', onClick);
    return () => {
      title.removeEventListener('pointermove', onMove);
      title.removeEventListener('pointerleave', onLeave);
      title.removeEventListener('click', onClick);
      if (raf) cancelAnimationFrame(raf);
      shuffle?.kill();
      gsap.killTweensOf([...letters, ...echoes]);
      gsap.set([...letters, ...echoes], { clearProps: 'transform' });
    };
  }, [reduced, root]);
}
