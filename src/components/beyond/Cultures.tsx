import { useState } from 'react';
import { EXCHANGE } from '../../data/beyond';
import Shot from './Shot';
import T from './Text';
import type { OpenPanel } from './types';

const TONES = ['sage', 'petal', 'cobalt', 'coral', 'lilac'] as const;

/** 05 — the interlude: a window that opens as you reach it. */
export default function Cultures({ open }: { open: OpenPanel }) {
  const [f, setF] = useState(0);
  const [back, setBack] = useState(false);
  const frame = EXCHANGE.frames[f];

  return (
    <div id="bd-cultures" data-bd className="bd-cult">
      <h2 className="bd-cult__title" aria-label="Across Cultures">
        <span className="bd-cult__a" aria-hidden="true"><small className="mono">05 · Interlude</small>Across</span>
        <span className="bd-cult__b bd-t-sage" aria-hidden="true">Cultures</span>
      </h2>

      <figure className="bd-window">
        <div className="bd-window__view" aria-live="polite">
          <span key={f} className="bd-window__frame">
            <Shot photo={frame.photo} tone={TONES[f % TONES.length]} form="scene" className="bd-window__shot" />
          </span>
        </div>
        <figcaption>
          <span className="mono">Frame {f + 1} of {EXCHANGE.frames.length}</span>
          <span className="bd-window__cap"><T>{frame.caption}</T></span>
        </figcaption>
      </figure>

      <div className="bd-wrap bd-cult__below">
        <div className="bd-film" role="group" aria-label="Choose a photograph" data-rv>
          {EXCHANGE.frames.map((x, k) => (
            <button key={k} type="button" aria-pressed={k === f} aria-label={`Show photograph ${k + 1}`} onClick={() => setF(k)}>
              <Shot photo={x.photo} tone={TONES[k % TONES.length]} form="scene" quiet />
              <span className="mono" aria-hidden="true">{String(k + 1).padStart(2, '0')}</span>
            </button>
          ))}
        </div>

        <div className="bd-cult__story" data-rv>
          <p className="bd-cult__prog"><T>{EXCHANGE.programme}</T></p>
          <dl className="bd-notes">
            <div><dt className="mono">Where</dt><dd><T>{EXCHANGE.place}</T></dd></div>
            <div><dt className="mono">When</dt><dd><T>{EXCHANGE.dates}</T></dd></div>
            <div><dt className="mono">Host</dt><dd><T>{EXCHANGE.host}</T></dd></div>
          </dl>
          <button type="button" className="bd-go mono" onClick={() => open('culture', 'exchange')}>Read the whole exchange <i aria-hidden="true">→</i></button>
        </div>

        <div className={`bd-card bd-t-coral${back ? ' is-back' : ''}`} data-rv>
          <button type="button" onClick={() => setBack((b) => !b)} aria-pressed={back}>
            <span className="bd-card__in">
              <span className="bd-card__face bd-card__face--front" aria-hidden={back}>
                <span className="mono">Postcard</span>
                <span className="bd-card__big">Greetings from <T>{EXCHANGE.place}</T></span>
                <span className="mono">Turn it over ↻</span>
              </span>
              <span className="bd-card__face bd-card__face--back" aria-hidden={!back}>
                <span className="mono">Written home</span>
                <span className="bd-card__note"><T>{EXCHANGE.postcard}</T></span>
                <span className="mono">Turn it back ↺</span>
              </span>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
