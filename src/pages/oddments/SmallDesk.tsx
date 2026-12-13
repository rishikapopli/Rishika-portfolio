// The desk on screens under 900px: the same keepsakes scattered round the title, fitted to one screen.
// Each can be dragged about by finger; a tap that doesn't move opens it.
import React, { useLayoutEffect, useRef } from 'react';

export type DeskItem = { key: string; label: string; onOpen: () => void; art: React.ReactNode };

// centre x, centre y (fractions of the desk), width (fraction of the desk's width), tilt in degrees
type Spot = [number, number, number, number];

const UPRIGHT: Record<string, Spot> = {
  records: [0.36, 0.13, 0.36, -7],
  camera: [0.75, 0.14, 0.36, 8],
  notes: [0.18, 0.29, 0.27, -8],
  piece: [0.8, 0.31, 0.25, 6],
  cinema: [0.23, 0.645, 0.33, -10],
  daily: [0.74, 0.652, 0.33, 6],
  slip: [0.27, 0.862, 0.33, 7],
  margins: [0.74, 0.877, 0.32, -6],
};
// a phone on its side: a row above the title and a row below it
const SIDEWAYS: Record<string, Spot> = {
  records: [0.14, 0.19, 0.15, -7],
  camera: [0.38, 0.18, 0.17, 6],
  piece: [0.62, 0.19, 0.13, 5],
  notes: [0.86, 0.19, 0.13, -6],
  cinema: [0.14, 0.8, 0.17, -8],
  daily: [0.38, 0.8, 0.14, 5],
  slip: [0.62, 0.81, 0.16, 6],
  margins: [0.86, 0.8, 0.16, -5],
};

// where the visitor has left things, as fractions of the desk; upright and sideways are kept apart
export type DeskMoves = Record<string, [number, number]>;

const isSideways = (el: HTMLElement) => el.clientWidth > el.clientHeight * 1.25;
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

export default function SmallDesk({ items, moves }: { items: DeskItem[]; moves: React.MutableRefObject<DeskMoves> }) {
  const desk = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: number; px: number; py: number; x: number; y: number; moved: boolean } | null>(null);
  const top = useRef(1);
  const swallowClick = useRef(false);

  const down = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (drag.current || e.button !== 0) return;
    swallowClick.current = false;
    const btn = e.currentTarget;
    // held from the start, so a quick mouse can't slip off the piece before it moves
    btn.setPointerCapture(e.pointerId);
    drag.current = { id: e.pointerId, px: e.clientX, py: e.clientY, x: parseFloat(btn.style.left) / 100, y: parseFloat(btn.style.top) / 100, moved: false };
  };
  const move = (e: React.PointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    const el = desk.current;
    if (!d || !el || d.id !== e.pointerId) return;
    const dx = e.clientX - d.px;
    const dy = e.clientY - d.py;
    const btn = e.currentTarget;
    if (!d.moved) {
      if (Math.hypot(dx, dy) < 6) return;
      d.moved = true;
      btn.style.zIndex = String(++top.current);
      btn.classList.add('is-dragging');
    }
    const x = clamp(d.x + dx / el.clientWidth, 0.08, 0.92);
    const y = clamp(d.y + dy / el.clientHeight, 0.06, 0.94);
    btn.style.left = `${x * 100}%`;
    btn.style.top = `${y * 100}%`;
    moves.current[`${isSideways(el) ? 'side' : 'up'}:${btn.dataset.spot}`] = [x, y];
  };
  const up = (e: React.PointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    swallowClick.current = d.moved;
    e.currentTarget.classList.remove('is-dragging');
    drag.current = null;
  };

  useLayoutEffect(() => {
    const el = desk.current;
    if (!el) return;
    const lay = () => {
      const W = el.clientWidth;
      const H = el.clientHeight;
      const sideways = isSideways(el);
      const spots = sideways ? SIDEWAYS : UPRIGHT;
      // tablets have room to breathe, so the pieces take a smaller share of the width
      // and on a short phone they shrink so the names stay clear of each other
      const short = !sideways && H < 680;
      const share = sideways ? 1 : W > 600 ? 0.72 : short ? 0.85 : 0.95;
      const tall = sideways ? 0.27 : short ? 0.15 : 0.19;
      el.querySelectorAll<HTMLButtonElement>('[data-spot]').forEach((btn) => {
        const [x, y, w, tilt] = spots[btn.dataset.spot as string];
        const art = btn.firstElementChild as HTMLElement;
        const s = Math.min((w * W * share) / art.offsetWidth, (tall * H) / art.offsetHeight);
        const [left, atTop] = moves.current[`${sideways ? 'side' : 'up'}:${btn.dataset.spot}`] ?? [x, y];
        btn.style.left = `${left * 100}%`;
        btn.style.top = `${atTop * 100}%`;
        btn.style.transform = `translate(-50%, -50%) rotate(${tilt}deg) scale(${s})`;
      });
    };
    lay();
    const watch = new ResizeObserver(lay);
    watch.observe(el);
    return () => watch.disconnect();
  }, [moves]);

  return (
    <div ref={desk} className="od-desk">
      <div className="od-desk__title">
        <h1 className="font-display font-bold m-0">
          Rishika’s
          <br />
          <em className="font-normal italic">Archive</em>
        </h1>
        <div className="od-desk__tag font-mono-ed">N° 06</div>
      </div>
      {items.map((item) => (
        <button
          key={item.key}
          type="button"
          data-spot={item.key}
          className="od-mobile-obj od-desk__item"
          aria-label={item.label}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={up}
          onDragStart={(e) => e.preventDefault()}
          onClick={(e) => {
            // the click that ends a drag opens nothing; keyboard clicks (detail 0) always do
            if (swallowClick.current && e.detail !== 0) { swallowClick.current = false; return; }
            item.onOpen();
          }}
        >
          {item.art}
        </button>
      ))}
    </div>
  );
}
