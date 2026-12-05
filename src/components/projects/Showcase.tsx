import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Plate from './Plate';
import { travelOn } from '../casestudy/journey';
import { lookOf } from './looks';
import { PROJECTS, numberOf, two, type Project } from '../../data/projects';

/**
 * The project on show, in its own colour: its screens as taped prints, then what it is, what
 * it is built with, and every way into it. Remounted per project (by key) so each arrives anew.
 */
export default function Showcase({ project: p, onRead, onBack }: { project: Project; onRead: () => void; onBack: () => void }) {
  const n = numberOf(p);
  const look = lookOf(p.slug, p.name, n);
  const [view, setView] = useState(0);
  const shot = p.shots[view];

  // the other screens are fetched quietly, so turning between them never waits
  useEffect(() => { p.shots.slice(1).forEach((s) => { new Image().src = s.src; }); }, [p]);

  return (
    <article className={`ps pm-tint--${look.tint}`} aria-labelledby="ps-name">
      <p className="ps-head mono">
        <span>Now showing</span>
        <i aria-hidden="true" />
        <span>{two(n)} / {two(PROJECTS.length)}</span>
      </p>

      <figure className="ps-view">
        <div className="ps-view__stage">
          {shot ? (
            <div className="ps-print" key={shot.src}>
              <span className="tape ps-tape" aria-hidden="true" />
              <img src={shot.src} width={shot.width} height={shot.height} alt={shot.alt} />
            </div>
          ) : (
            <div className="ps-drawn"><Plate project={p} /></div>
          )}
        </div>
        <figcaption>
          <span className="mono">{shot ? shot.label : 'Drawn poster · no screenshot'}</span>
          {p.shots.length > 1 && (
            <span className="ps-reel" role="group" aria-label={`${p.name} screenshots`}>
              {p.shots.map((s, i) => (
                <button key={s.src} type="button" aria-label={s.label} aria-pressed={i === view} onClick={() => setView(i)}>
                  <img src={s.src} alt="" loading="lazy" />
                </button>
              ))}
            </span>
          )}
        </figcaption>
      </figure>

      <div className="ps-text">
        <p className="mono ps-kind">{p.kind} · {p.year}</p>
        <h3 id="ps-name" className={`ps-name pm-face--${look.face}`} tabIndex={-1}>{p.name}</h3>
        <p className="ps-tagline">{p.tagline}</p>
        <p className="ps-what">{p.blurb}</p>
        <ul className="ps-tags" aria-label="Built with">{p.tags.map((t) => <li key={t} className="mono">{t}</li>)}</ul>
        <div className="ps-links">
          <Link className="ps-read" to={`/projects/${p.slug}`} onClick={(e) => { onRead(); travelOn(e, { to: `/projects/${p.slug}`, project: p }); }}>Read the case study <i aria-hidden="true">→</i></Link>
          {p.live && <a href={p.live} target="_blank" rel="noreferrer">Live site ↗</a>}
          {p.repos.map((r, i) => <a key={r.url} href={r.url} target="_blank" rel="noreferrer" title={r.label}>{i === 0 ? 'GitHub ↗' : `${r.label} ↗`}</a>)}
        </div>
        <button type="button" className="ps-back mono" onClick={onBack}>↑ Back to the mosaic</button>
      </div>
    </article>
  );
}
