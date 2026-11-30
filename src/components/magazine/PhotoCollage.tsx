import { useEffect } from 'react';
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

  return (
    <div className="collage" role="group" aria-label="Photograph collage">
      {COLLAGE.map((p) => (
        <PolaroidPhoto key={p.id} photo={p} mx={mx} my={my} onOpen={onOpen} />
      ))}
    </div>
  );
}
