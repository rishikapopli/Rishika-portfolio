import { useRef, useState } from 'react';
import Shot from './Shot';
import { CLUBS, HACKATHONS } from '../../data/beyond';
import type { OpenPanel } from './types';

/** 03 · A compact ledger for hackathons, then the clubs at full scale. */
export default function PartOf({ open }: { open: OpenPanel }) {
  const list = useRef<HTMLUListElement>(null);
  const [hover, setHover] = useState<number | null>(null);
  const raf = useRef(0);

  const move = (e: React.PointerEvent) => {
    const el = list.current;
    if (!el || e.pointerType !== 'mouse') return;
    cancelAnimationFrame(raf.current);
    const { clientX: x, clientY: y } = e;
    raf.current = requestAnimationFrame(() => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${x - r.left}px`);
      el.style.setProperty('--my', `${y - r.top}px`);
    });
  };

  return (
    <section id="bd-part" className="bd-part" data-bd aria-label="Things I’ve been part of">
      <div className="bd-wrap">
        <header className="bd-head">
          <p className="mono bd-head__meta">03 / 05 · Hackathons, achievements &amp; clubs</p>
          <h2 className="bd-h"><span>Things I’ve been <em>part of</em></span></h2>
        </header>

        <div className="bd-sub">
          <h3 className="mono bd-sub__t">Hackathons &amp; achievements</h3>
          <ol className="bd-ledger">
            {HACKATHONS.map((h, n) => (
              <li key={h.id} data-rv>
                <button type="button" className="bd-ledger__row" onClick={() => open('hack', h.id)} aria-label={`Open details: ${h.event}`}>
                  <span className="mono bd-ledger__n">{String(n + 1).padStart(2, '0')}</span>
                  <span className="bd-ledger__name">{h.event}</span>
                  <span className="mono bd-ledger__meta">{h.year}</span>
                  <span className="mono bd-ledger__meta bd-ledger__role">{h.role}</span>
                  <span className="mono bd-ledger__go" aria-hidden="true">Open ↗</span>
                </button>
              </li>
            ))}
          </ol>
        </div>

        <div className="bd-sub bd-sub--clubs">
          <h3 className="mono bd-sub__t">Clubs &amp; communities</h3>
          <ul className="bd-clubs" ref={list} onPointerMove={move} onPointerLeave={() => setHover(null)}>
            {CLUBS.map((c, n) => (
              <li key={c.id} data-rv>
                <button
                  type="button"
                  className={`bd-club${hover === n ? ' on' : ''}`}
                  onPointerEnter={(e) => { if (e.pointerType === 'mouse') setHover(n); }}
                  onFocus={() => setHover(n)}
                  onBlur={() => setHover(null)}
                  onClick={() => open('club', c.id)}
                  aria-label={`Open details: ${c.name}`}
                >
                  <span className="mono bd-club__n">{String(n + 1).padStart(2, '0')}</span>
                  <span className="bd-club__name">{c.name}</span>
                  <span className="mono bd-club__meta">{c.domain}<br />{c.role}<br />{c.year}</span>
                </button>
              </li>
            ))}
            <li className="bd-peek" aria-hidden="true">
              {CLUBS.map((c, n) => (<div key={c.id} className={`bd-peek__i${hover === n ? ' on' : ''}`}><Shot photo={c.photos[0]} /></div>))}
            </li>
          </ul>
          <p className="mono bd-note">Add a club by copying one entry in src/data/beyond.ts.</p>
        </div>
      </div>
    </section>
  );
}
