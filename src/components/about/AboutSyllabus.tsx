import { useState } from 'react';
import { ABOUT } from '../../data/about';

/**
 * A two-sided card in place of a student ID: on the syllabus is what I formally study,
 * off it is what I pick up on my own. Press it to turn it over.
 */
export default function AboutSyllabus() {
  const { education: e } = ABOUT;
  const [turned, setTurned] = useState(false);

  return (
    <div className="ap-card" data-rise="0.5">
      <button type="button" className="ap-card__flip" aria-pressed={turned} onClick={() => setTurned((t) => !t)}>
        {/* the turning happens inside the button: browsers do not keep 3D on a button itself */}
        <span className="ap-card__inner">
          <span className="ap-card__face" aria-hidden={turned}>
            <span className="ap-card__kind mono">{e.on}</span>
            <span className="ap-card__turn mono">{e.turn} <i aria-hidden="true">↻</i></span>
            <span className="ap-card__body">
              <strong>{e.university}</strong>
              <span>{e.degree}</span>
            </span>
          </span>

          <span className="ap-card__face ap-card__face--back" aria-hidden={!turned}>
            <span className="ap-card__kind mono">{e.off}</span>
            <span className="ap-card__turn mono">{e.turnBack} <i aria-hidden="true">↻</i></span>
            <span className="ap-card__body ap-card__list">
              {e.unofficial.map((line) => <span key={line}>{line}</span>)}
            </span>
          </span>
        </span>
      </button>
    </div>
  );
}
