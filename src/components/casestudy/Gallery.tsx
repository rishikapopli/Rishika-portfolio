import { useState } from 'react';
import Text from './Text';
import type { Project } from '../../data/projects';

/** the product itself: its screenshots one at a time, and the way to try it */
export default function Gallery({ project: p }: { project: Project }) {
  const [at, setAt] = useState(0);
  const shot = p.shots[at];
  return (
    <>
      {shot ? (
        <figure className="cs-gallery">
          <div className="cs-gallery__frame">
            <img key={shot.src} src={shot.src} width={shot.width} height={shot.height} alt={shot.alt} loading="lazy" />
          </div>
          <figcaption>
            <span>{shot.alt}</span>
            {p.shots.length > 1 && (
              <span className="cs-gallery__pick" role="group" aria-label="Screenshots">
                {p.shots.map((s, i) => <button key={s.src} type="button" className="mono" aria-pressed={i === at} onClick={() => setAt(i)}>{s.label}</button>)}
              </span>
            )}
          </figcaption>
        </figure>
      ) : (
        <p className="cs-p"><Text>{`[Add screenshots or a short screen recording of ${p.name}]`}</Text></p>
      )}
      {p.live ? (
        <p className="cs-p"><a className="cs-demo" href={p.live} target="_blank" rel="noreferrer">Try the live demo <span aria-hidden="true">↗</span></a></p>
      ) : (
        <p className="cs-note">No public demo is listed for this project.</p>
      )}
    </>
  );
}
