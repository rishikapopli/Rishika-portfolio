import { useState } from 'react';
import Shot from './Shot';
import { LIFE } from '../../data/beyond';

/** 02 · Six words, one frame. Hover, focus or tap a word and the photograph and note answer it. */
export default function Life() {
  const [i, setI] = useState(0);
  const cur = LIFE[i];
  return (
    <section id="bd-life" className="bd-life" data-bd aria-label="A life outside the screen">
      <div className="bd-wrap">
        <header className="bd-head">
          <p className="mono bd-head__meta">02 / 05 · Interests</p>
          <h2 className="bd-h"><span>A life outside <em>the screen</em></span></h2>
        </header>
        <div className="bd-life__grid">
          <ul className="bd-life__words">
            {LIFE.map((x, n) => (
              <li key={x.id}>
                <button
                  type="button"
                  className={`bd-life__word${n === i ? ' on' : ''}`}
                  aria-pressed={n === i}
                  onMouseEnter={() => setI(n)}
                  onFocus={() => setI(n)}
                  onClick={() => setI(n)}
                >
                  <span className="mono">{String(n + 1).padStart(2, '0')}</span>{x.k}
                </button>
              </li>
            ))}
          </ul>
          <div className="bd-life__stage" aria-live="polite">
            <div key={cur.id} className="bd-life__fade">
              <Shot photo={cur.photo} className="bd-life__shot" />
              <p className="bd-life__note">{cur.note}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
