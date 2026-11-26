import { useRef, useState, type CSSProperties, type KeyboardEvent, type TransitionEvent } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { COMMUNITIES } from '../../data/beyond';
import Shot from './Shot';
import T from './Text';
import type { OpenPanel } from './types';

const stacked = () => window.matchMedia('(max-width: 899px)').matches;

/** 03 — a shelf of spines. Pull one out and it opens into its own feature. */
export default function Communities({ open }: { open: OpenPanel }) {
  const [active, setActive] = useState(0);
  const spines = useRef<(HTMLButtonElement | null)[]>([]);

  const keys = (e: KeyboardEvent, k: number) => {
    const n = COMMUNITIES.length;
    const to = ['ArrowRight', 'ArrowDown'].includes(e.key) ? k + 1 : ['ArrowLeft', 'ArrowUp'].includes(e.key) ? k - 1 : null;
    if (to === null) return;
    e.preventDefault();
    spines.current[(to + n) % n]?.focus();
  };
  // stacked layout: once the heights settle, keep the opened spine in view below the header
  const settled = (e: TransitionEvent, k: number) => {
    if (e.target !== e.currentTarget) return;
    ScrollTrigger.refresh();
    if (e.propertyName === 'grid-template-rows' && k === active) {
      const el = spines.current[k];
      if (el && el.getBoundingClientRect().top < 70) el.closest('article')?.scrollIntoView({ block: 'start' });
    }
  };

  return (
    <div id="bd-part" data-bd className="bd-com">
      <div className="bd-wrap">
        <header className="bd-com__head">
          <p className="mono bd-chip bd-t-coral">03 · The shelf</p>
          <h2 className="bd-h">
            <span className="bd-line"><span data-ln><strong>Communities</strong></span></span>
            <span className="bd-line"><span data-ln><em>I’ve been part of</em></span></span>
          </h2>
          <p className="bd-com__hint mono" data-rv>Pull a spine to open it</p>
        </header>

        <div className="bd-shelf" data-rv style={{ '--n': COMMUNITIES.length } as CSSProperties}>
          {COMMUNITIES.map((c, k) => {
            const on = k === active;
            return (
              <article key={c.id} className={`bd-vol bd-t-${c.tone}${on ? ' is-open' : ''}`}>
                <h3>
                  <button
                    ref={(el) => { spines.current[k] = el; }} type="button" className="bd-vol__spine"
                    aria-expanded={on} aria-controls={`${c.id}-body`}
                    onClick={() => setActive(on && stacked() ? -1 : k)} onKeyDown={(e) => keys(e, k)}
                  >
                    <span className="bd-vol__n">{String(k + 1).padStart(2, '0')}</span>
                    <span className="bd-vol__name"><T>{c.name}</T></span>
                    <i className={`bd-emblem bd-emblem--${c.emblem}`} aria-hidden="true" />
                  </button>
                </h3>
                <div className="bd-vol__body" id={`${c.id}-body`} inert={!on} onTransitionEnd={(e) => settled(e, k)}>
                  <div className="bd-vol__clip">
                    <div className="bd-vol__page">
                      <div className="bd-vol__text">
                        <p className="mono bd-vol__meta"><T>{c.domain}</T> <span aria-hidden="true">·</span> <T>{c.years}</T></p>
                        <p className="bd-accent mono">I was</p>
                        <p className="bd-vol__role"><T>{c.role}</T></p>
                        <dl className="bd-notes">
                          <div><dt className="mono">Contributed</dt><dd><T>{c.contributions}</T></dd></div>
                          <div><dt className="mono">Events</dt><dd><T>{c.events}</T></dd></div>
                        </dl>
                        <button type="button" className="bd-go mono" onClick={() => open('community', c.id)}>The whole story <i aria-hidden="true">→</i></button>
                      </div>
                      <div className="bd-vol__pics">
                        <Shot photo={c.photos[0]} tone={c.tone} form={c.emblem} className="bd-vol__p1" />
                        <Shot photo={c.photos[1]} tone={c.tone === 'marigold' ? 'coral' : 'marigold'} form="half" className="bd-vol__p2" />
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
