import { useEffect, useRef, type RefObject } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * A pale ring that trails the pointer over the cover and names what a click would do.
 * Purely an addition: the system cursor stays exactly as it was. Mouse only.
 */
export default function CoverCursor({ host }: { host: RefObject<HTMLElement | null> }) {
  const reduced = useReducedMotion();
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = host.current;
    const dot = ring.current;
    if (!el || !dot || reduced || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    let raf = 0;
    let on = false;
    const to = { x: 0, y: 0 };
    const at = { x: 0, y: 0 };

    const frame = () => {
      at.x += (to.x - at.x) * 0.2;
      at.y += (to.y - at.y) * 0.2;
      dot.style.transform = `translate3d(${at.x}px, ${at.y}px, 0)`;
      raf = Math.abs(to.x - at.x) + Math.abs(to.y - at.y) > 0.3 ? requestAnimationFrame(frame) : 0;
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      to.x = e.clientX;
      to.y = e.clientY;
      if (!on) {
        on = true;
        at.x = to.x;
        at.y = to.y;
      }
      const hit = (e.target as Element).closest<HTMLElement>('[data-cursor]');
      dot.dataset.on = '';
      dot.dataset.kind = hit?.dataset.cursor ?? '';
      if (label.current) label.current.textContent = hit?.dataset.cursor ?? '';
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const leave = () => {
      on = false;
      delete dot.dataset.on;
    };

    el.addEventListener('pointermove', move, { passive: true });
    el.addEventListener('pointerleave', leave);
    window.addEventListener('scroll', leave, { passive: true });
    return () => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
      window.removeEventListener('scroll', leave);
      if (raf) cancelAnimationFrame(raf);
      leave();
    };
  }, [host, reduced]);

  return (
    <div className="cv-cursor" ref={ring} aria-hidden="true">
      <i />
      <span className="mono" ref={label} />
    </div>
  );
}
