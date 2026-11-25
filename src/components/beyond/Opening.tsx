import Shot from './Shot';
import { BEYOND_CHAPTERS, OPENING } from '../../data/beyond';

/** 01 · The cinematic opening. A short sticky stage: BEYOND parts as you scroll, the photograph grows between the halves. */
export default function Opening({ go }: { go: (id: string) => void }) {
  return (
    <section id="bd-code" className="bd-code" data-bd aria-label="Beyond the code">
      <div className="bd-code__stage">
        <p className="mono bd-code__meta">Chapter 04 · Beyond the code</p>
        <h2 className="bd-code__title" aria-label="Beyond">
          <span className="bd-code__w1" aria-hidden="true">BEY</span>
          <span className="bd-code__w2" aria-hidden="true">OND</span>
        </h2>
        <figure className="bd-code__photo">
          <Shot photo={OPENING.photo} />
          <figcaption className="mono">{OPENING.annotation}</figcaption>
        </figure>
        <div className="bd-code__text">
          <p className="bd-code__lede">{OPENING.lede}</p>
          <p className="mono bd-ph">{OPENING.note}</p>
        </div>
        <ol className="bd-code__index" aria-label="In this chapter">
          {BEYOND_CHAPTERS.slice(1).map((c) => (
            <li key={c.id}>
              <button type="button" className="mono" onClick={() => go(c.id)}><span>{c.n}</span>{c.title}</button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
