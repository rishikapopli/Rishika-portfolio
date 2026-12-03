import { useRef, useState } from 'react';
import Art from './Art';
import { useFitName } from './useFitName';
import type { Project } from '../../data/projects';

const TABS = ['What it does', 'How it’s built', 'My part'] as const;
const two = (n: number) => String(n).padStart(2, '0');

/**
 * The one stage every project is shown on. Its name crosses from the page onto the project's
 * own ground; below are the pictures, then the facts, read in three turns. Remounted for each
 * project (by key), so each arrives with the same entrance.
 */
export default function Stage({ project: p, number, total, tab, onTab }: {
  project: Project;
  number: number;
  total: number;
  tab: number;
  onTab: (tab: number) => void;
}) {
  const [view, setView] = useState(0);
  const name = useRef<HTMLHeadingElement>(null);
  useFitName(name, p.name);
  const shot = p.shots[view];

  return (
    <article className={`pj-stage pj-tone--${p.tone}`} aria-labelledby="pj-stage-name">
      <p className="pj-stage__head mono">
        <span>No. {two(number)} of {two(total)}</span>
        <span>{p.fields.join(' · ')}</span>
        <span>{p.year}</span>
      </p>

      <h3 ref={name} id="pj-stage-name" className="pj-name" aria-label={p.name}>
        <span aria-hidden="true">
          {p.name.split('').map((letter, i) => <i key={i} style={{ animationDelay: `${i * 35}ms` }}>{letter === ' ' ? ' ' : letter}</i>)}
        </span>
      </h3>

      <div className="pj-wall">
        <figure className="pj-view">
          <div className="pj-view__frame">
            {shot ? <img key={shot.src} src={shot.src} width={shot.width} height={shot.height} alt={shot.alt} /> : p.art && <Art kind={p.art} />}
          </div>
          <figcaption className="mono">
            <span>{shot ? shot.label : 'Drawn plate · no screenshot in the repository'}</span>
            {p.shots.length > 1 && (
              <span className="pj-reel" role="group" aria-label={`${p.name} screenshots`}>
                {p.shots.map((s, i) => (
                  <button key={s.src} type="button" aria-pressed={i === view} aria-label={s.label} onClick={() => setView(i)}>
                    <img src={s.src} alt="" loading="lazy" />
                  </button>
                ))}
              </span>
            )}
          </figcaption>
        </figure>
      </div>

      <div className="pj-detail">
        <div className="pj-detail__lead">
          <p className="pj-tagline">{p.tagline}</p>
          <p className="pj-summary">{p.summary}</p>
          <ul className="pj-links">
            {p.live && <li><a className="pj-go pj-go--live" href={p.live} target="_blank" rel="noreferrer">Visit live <span aria-hidden="true">↗</span></a></li>}
            {p.repos.map((r) => (
              <li key={r.url}><a className="pj-go" href={r.url} target="_blank" rel="noreferrer">GitHub · {r.label} <span aria-hidden="true">↗</span></a></li>
            ))}
          </ul>
        </div>

        <div className="pj-facts">
          <div className="pj-tabs" role="group" aria-label={`About ${p.name}`}>
            {TABS.map((t, i) => (
              <button key={t} type="button" className="mono" aria-pressed={tab === i} aria-controls="pj-sheet" onClick={() => onTab(i)}>{t}</button>
            ))}
          </div>
          <div id="pj-sheet" className="pj-sheet" key={tab} aria-live="polite">
            {tab === 0 && <ul className="pj-features">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>}
            {tab === 1 && (
              <>
                <dl className="pj-stack">
                  {p.stack.map((s) => (
                    <div key={s.layer}><dt className="mono">{s.layer}</dt><dd>{s.items}</dd></div>
                  ))}
                </dl>
                {p.notes?.map((n) => <p key={n} className="pj-note">{n}</p>)}
              </>
            )}
            {tab === 2 && <p className="pj-part">{p.part}</p>}
          </div>
          {p.status && <p className="pj-status"><span className="mono">Where it stands</span>{p.status}</p>}
        </div>
      </div>
    </article>
  );
}
