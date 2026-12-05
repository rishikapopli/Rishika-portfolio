import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { HACKATHONS } from '../../data/beyond';
import Shot from './Shot';
import T from './Text';
import type { OpenPanel } from './types';

/** 02 — a logbook: one entry on the desk at a time, the rest one tap away. */
export default function Diaries({ open }: { open: OpenPanel }) {
  const [i, setI] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const swipe = useRef<number | null>(null);
  const n = HACKATHONS.length;
  const h = HACKATHONS[i];
  const num = String(i + 1).padStart(2, '0');

  const select = (to: number, focus = false) => {
    const next = (to + n) % n;
    setI(next);
    if (focus) tabs.current[next]?.focus({ preventScroll: true });
  };
  const keys = (e: KeyboardEvent) => {
    const to = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? n - 1 : null;
    if (to === null) return;
    e.preventDefault();
    select(to, true);
  };
  const up = (e: PointerEvent) => {
    if (swipe.current === null) return;
    const d = e.clientX - swipe.current;
    swipe.current = null;
    if (Math.abs(d) > 50) select(i + (d < 0 ? 1 : -1));
  };

  return (
    <div id="bd-hack" data-bd className="bd-diary">
      <div className="bd-wrap">
        <header className="bd-head">
          <p className="mono bd-chip bd-t-cobalt">02 · Field journal</p>
          <h2 className="bd-h">
            <span className="bd-line"><span data-ln><em>The Hackathon</em></span></span>
            <span className="bd-line"><span data-ln><strong>Diaries</strong></span></span>
          </h2>
        </header>

        <div
          className="bd-diary__desk" id="bd-diary-panel" role="tabpanel" aria-labelledby={`bd-tab-${h.id}`}
          onPointerDown={(e) => { if (e.pointerType !== 'mouse') swipe.current = e.clientX; }}
          onPointerUp={up} onPointerCancel={() => { swipe.current = null; }}
        >
          <div className="bd-diary__num bd-t-cobalt" aria-hidden="true"><span key={h.id}>{num}</span></div>

          <div className="bd-diary__entry" key={`e-${h.id}`}>
            <p className="mono bd-accent"><T>{h.year}</T> <span aria-hidden="true">/</span> <T>{h.organiser}</T></p>
            <h3><T>{h.event}</T></h3>
            <p className="bd-diary__project"><T>{h.project}</T></p>
            <dl className="bd-notes">
              <div><dt className="mono">My role</dt><dd><T>{h.role}</T></dd></div>
              <div><dt className="mono">Team</dt><dd><T>{h.team}</T></dd></div>
              {!h.recognition && <div><dt className="mono">Remember</dt><dd><T>{h.moment}</T></dd></div>}
            </dl>
            {h.recognition && (
              <div className="bd-honour">
                <p className="mono">Remember</p>
                <p className="bd-honour__title">{h.recognition.title}</p>
                <ul>
                  {h.recognition.prizes.map((z) => <li key={z.of}><strong>{z.sum}</strong> <span className="mono">{z.of}</span></li>)}
                </ul>
                {h.recognition.also && <p className="bd-honour__also"><i>and</i> {h.recognition.also}</p>}
              </div>
            )}
            <button type="button" className="bd-go mono" onClick={() => open('hack', h.id)}>Read the full entry <i aria-hidden="true">→</i></button>
          </div>

          <div className="bd-diary__side" key={`p-${h.id}`}>
            {h.outcome && !h.recognition && <p className="bd-outcome bd-t-cherry"><span className="mono">Outcome</span><strong><T>{h.outcome}</T></strong></p>}
            {h.certificate && (
              <button type="button" className="bd-cert" onClick={() => open('hack', h.id)} aria-label={`View the ${h.certificate.alt}`}>
                <img src={h.certificate.src} alt={h.certificate.alt} width={1600} height={1131} loading="lazy" decoding="async" />
                <span className="mono" aria-hidden="true">Certificate · view larger</span>
              </button>
            )}
            {/* with a certificate on show, only real photographs join it */}
            {(!h.certificate || h.photos[0].src) && <Shot photo={h.photos[0]} tone="marigold" form="half" className="bd-diary__p1" />}
            {(!h.certificate || h.photos[1].src) && <Shot photo={h.photos[1]} tone="petal" form="sun" className="bd-diary__p2" />}
          </div>
        </div>

        <div className="bd-diary__tabs" role="tablist" aria-label="Diary entries" onKeyDown={keys}>
          {HACKATHONS.map((x, k) => (
            <button
              key={x.id} ref={(el) => { tabs.current[k] = el; }} type="button" role="tab" id={`bd-tab-${x.id}`}
              aria-selected={k === i} aria-controls="bd-diary-panel" className="bd-t-cobalt" tabIndex={k === i ? 0 : -1} onClick={() => select(k)}
            >
              <span className="mono">Entry {String(k + 1).padStart(2, '0')}</span>
              <span className="bd-diary__tabname"><T>{x.event}</T></span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
