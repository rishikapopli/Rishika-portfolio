import { useRef, useState, type KeyboardEvent } from 'react';
import { VOICES, type Voice } from '../../data/beyond';
import Shot from './Shot';
import T from './Text';
import type { OpenPanel } from './types';

/** Each form of speaking is typeset its own way. */
function Stage({ v }: { v: Voice }) {
  if (v.id === 'mun') {
    return (
      <div className="bd-mun">
        <div className="bd-placard bd-t-cobalt">
          <span className="mono">{v.headLabel}</span>
          <strong><T>{v.headline}</T></strong>
        </div>
        <span className="bd-placard__stick" aria-hidden="true" />
        <p className="bd-floor__sub"><span className="mono">{v.subLabel}</span> <T>{v.sub}</T></p>
      </div>
    );
  }
  if (v.id === 'debating') {
    return (
      <div className="bd-deb">
        <span className="bd-deb__side bd-deb__side--for bd-t-coral" aria-hidden="true">For</span>
        <p className="bd-deb__motion"><span className="mono">{v.headLabel}</span> <T>{v.headline}</T></p>
        <span className="bd-deb__side bd-deb__side--against bd-t-cobalt" aria-hidden="true">Against</span>
        <p className="bd-floor__sub"><span className="mono">{v.subLabel}</span> <T>{v.sub}</T></p>
      </div>
    );
  }
  return (
    <div className="bd-spk bd-t-marigold">
      <span className="bd-spk__mark" aria-hidden="true">“</span>
      <p className="bd-spk__line"><span className="mono">{v.headLabel}</span> <T>{v.headline}</T></p>
      <p className="bd-floor__sub"><span className="mono">{v.subLabel}</span> <T>{v.sub}</T></p>
    </div>
  );
}

/** 04 — a transcript. Whoever you choose takes the floor. */
export default function Speaking({ open }: { open: OpenPanel }) {
  const [i, setI] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const v = VOICES[i];
  const keys = (e: KeyboardEvent) => {
    const to = ['ArrowRight', 'ArrowDown'].includes(e.key) ? i + 1 : ['ArrowLeft', 'ArrowUp'].includes(e.key) ? i - 1 : null;
    if (to === null) return;
    e.preventDefault();
    const next = (to + VOICES.length) % VOICES.length;
    setI(next);
    tabs.current[next]?.focus({ preventScroll: true });
  };
  const lines: [string, string][] = [['Event', v.event], ['Year', v.year], ['Role', v.role], ['Outcome', v.outcome], ['Note to self', v.note]];

  return (
    <div id="bd-voices" data-bd className="bd-say">
      <div className="bd-wrap">
        <header className="bd-say__head bd-t-lilac">
          <p className="mono">04 · Transcript</p>
          <h2 aria-label="The Art of Speaking Up">
            <em aria-hidden="true">The art of</em>
            <span className="bd-loud" aria-hidden="true">
              <span className="bd-loud__word">
                {'Speaking'.split('').map((l, k) => <span key={k} data-letter style={{ fontWeight: 400 + Math.round(k * 43) }}>{l}</span>)}
              </span>
              <span className="bd-loud__up" data-letter>up</span>
            </span>
          </h2>
        </header>

        <div className="bd-say__sheet">
          <div className="bd-say__who" role="tablist" aria-label="Who has the floor" aria-orientation="vertical" onKeyDown={keys}>
            <p className="mono" role="presentation">Give the floor to</p>
            {VOICES.map((x, k) => (
              <button
                key={x.id} ref={(el) => { tabs.current[k] = el; }} type="button" role="tab" id={`bd-who-${x.id}`}
                aria-selected={k === i} aria-controls="bd-floor" tabIndex={k === i ? 0 : -1} onClick={() => setI(k)}
              >
                <span>{x.kind}</span>
              </button>
            ))}
          </div>

          <div className="bd-floor" id="bd-floor" role="tabpanel" aria-labelledby={`bd-who-${v.id}`}>
            <div className="bd-floor__stage" key={v.id}><Stage v={v} /></div>
            <div className="bd-floor__record" key={`r-${v.id}`}>
              <Shot photo={v.photo} tone={v.id === 'mun' ? 'sage' : v.id === 'debating' ? 'marigold' : 'lilac'} form="arch" className="bd-floor__pic" />
              <ol className="bd-lines">
                {lines.map(([k, val], n) => (
                  <li key={k} style={{ animationDelay: `${n * 60}ms` }}>
                    <span className="mono bd-lines__n" aria-hidden="true">{String(n + 1).padStart(2, '0')}</span>
                    <span className="mono bd-lines__k">{k}</span>
                    <span className="bd-lines__v"><T>{val}</T></span>
                  </li>
                ))}
              </ol>
              <button type="button" className="bd-go mono" onClick={() => open('voice', v.id)}>Open the record <i aria-hidden="true">→</i></button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
