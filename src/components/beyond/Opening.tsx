import { useState } from 'react';
import { BEYOND_CHAPTERS, OPENING } from '../../data/beyond';
import Quartet from './Quartet';
import T from './Text';

/** 01: a typographic cover. A circle cut in four gives each of features 02 to 05 a piece. */
export default function Opening({ go }: { go: (id: string) => void }) {
  const [lit, setLit] = useState<string | null>(null);

  return (
    <div id="bd-code" data-bd className="bd-open">
      <div className="bd-wrap bd-open__in">
        <p className="bd-mast mono">
          <span className="bd-chip bd-t-marigold">Chapter 04</span>
          <span className="bd-mast__mid">{OPENING.kicker}</span>
          <span>Five features</span>
        </p>

        <div className="bd-open__grid">
          <div className="bd-open__type">
            <h2 className="bd-title">
              <span className="bd-title__w1">Beyond</span>{' '}
              <span className="bd-title__w2">the code<i className="bd-dot">,</i></span>
            </h2>
            <p className="bd-open__lede"><T>{OPENING.lede}</T></p>
          </div>
          <figure className="bd-open__fig">
            <Quartet go={go} lit={lit} onLight={setLit} />
            <figcaption className="mono">{OPENING.figureApart}</figcaption>
          </figure>
        </div>

        <nav className="bd-tiles" aria-label="In this issue">
          <ol>
            {BEYOND_CHAPTERS.slice(1).map((c) => (
              <li key={c.id}>
                <button
                  type="button" className={`bd-t-${c.tone}`} onClick={() => go(c.id)}
                  onPointerEnter={() => setLit(c.id)} onPointerLeave={() => setLit(null)}
                  onFocus={() => setLit(c.id)} onBlur={() => setLit(null)}
                >
                  <span className="bd-tiles__n">{c.n}</span>
                  <span className="bd-tiles__t">{c.title}</span>
                  <i aria-hidden="true">↓</i>
                </button>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </div>
  );
}
