import { useEffect, useRef } from 'react';
import { lookOf } from './looks';
import { numberOf, two, type Project } from '../../data/projects';

/**
 * One piece of the mosaic. Its middle is a window: the project's number rests there until a
 * pointer arrives, when a view of the work is drawn up over it.
 */
export default function Tile({ project: p, place, on, onShow, onChoose }: {
  project: Project;
  place: number;
  on: boolean;
  /** put this project on the showcase without going anywhere */
  onShow: () => void;
  onChoose: () => void;
}) {
  const n = numberOf(p);
  const look = lookOf(p.slug, p.name, n);
  const shot = p.shots[0];
  // a mouse that rests on a piece shows it; the short wait lets one pass over on the way elsewhere
  const wait = useRef(0);
  const rest = () => window.clearTimeout(wait.current);
  useEffect(() => rest, []);
  return (
    <li className={`pm-cell pm-cell--${place + 1}`} style={{ animationDelay: `${place * 55}ms` }}>
      <button
        type="button"
        className={`pm-tile pm-tint--${look.tint} pm-face--${look.face}`}
        aria-pressed={on}
        aria-controls="pm-showcase"
        aria-label={`${p.name}, ${p.kind}, ${p.year}`}
        data-project={p.slug}
        data-row
        onClick={() => { rest(); onChoose(); }}
        onPointerEnter={(e) => { if (e.pointerType === 'mouse') { rest(); wait.current = window.setTimeout(onShow, 130); } }}
        onPointerLeave={rest}
        onFocus={(e) => { if (e.currentTarget.matches(':focus-visible')) onShow(); }}
      >
        <span className="pm-tile__head mono" aria-hidden="true">
          <span>№ {two(n)}</span>
          <span className="pm-tile__mark">{on ? 'On show' : p.year}</span>
        </span>

        <span className="pm-tile__window" aria-hidden="true">
          <span className="pm-tile__figure">{two(n)}</span>
          {shot ? (
            <span className="pm-tile__print"><img src={shot.src} alt="" loading="lazy" decoding="async" /></span>
          ) : (
            <span className="pm-tile__print pm-tile__print--words">{(look.verbs ?? look.parts).map((v) => <i key={v}>{v}</i>)}</span>
          )}
        </span>

        <span className="pm-tile__foot" aria-hidden="true">
          <span className="pm-tile__name">{look.parts.map((part, i) => <b key={i}>{part}</b>)}</span>
          <span className="pm-tile__kind mono">{p.kind}</span>
        </span>
      </button>
    </li>
  );
}
