import { useEffect, useRef, useState } from 'react';
import { useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import PolaroidPhoto from './PolaroidPhoto';
import { COLLAGE } from '../../data/magazine';
import type { OpenNote } from './CoverDiscovery';

/** Scrapbook on the right. Pointer position adds a layer of depth. */
export default function PhotoCollage({ onOpen }: { onOpen: OpenNote }) {
  const reduce = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mx = useSpring(rawX, { stiffness: 55, damping: 18, mass: 1 });
  const my = useSpring(rawY, { stiffness: 55, damping: 18, mass: 1 });

  useEffect(() => {
    if (reduce || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const onMove = (e: PointerEvent) => {
      rawX.set((e.clientX / window.innerWidth - 0.5) * 2);
      rawY.set((e.clientY / window.innerHeight - 0.5) * 2);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [reduce, rawX, rawY]);

  // on phones the prints sit in a rail that is swiped; the dots follow the one in the middle
  const rail = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  const onScroll = () => {
    const el = rail.current;
    if (!el) return;
    const mid = el.scrollLeft + el.clientWidth / 2;
    let best = 0, gap = Infinity;
    Array.from(el.children).forEach((c, i) => {
      const box = c as HTMLElement;
      const d = Math.abs(box.offsetLeft + box.offsetWidth / 2 - mid);
      if (d < gap) { gap = d; best = i; }
    });
    setAt(best);
  };
  const go = (i: number) => {
    const c = rail.current?.children[i] as HTMLElement | undefined;
    c?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  };

  return (
    <>
      <div className="collage" role="group" aria-label="Photograph collage" ref={rail} onScroll={onScroll}>
        {COLLAGE.map((p) => (
          <PolaroidPhoto key={p.id} photo={p} mx={mx} my={my} onOpen={onOpen} />
        ))}
      </div>
      <div className="collage-dots" role="group" aria-label="Choose a photograph">
        <span className="mono collage-dots__hint" aria-hidden="true">Swipe</span>
        {COLLAGE.map((p, i) => (
          <button key={p.id} type="button" className={i === at ? 'is-on' : undefined} aria-label={`Photograph ${i + 1} of ${COLLAGE.length}`} aria-current={i === at} onClick={() => go(i)} />
        ))}
      </div>
    </>
  );
}
