import { BEYOND_CHAPTERS } from '../../data/beyond';

const SEATS = ['tl', 'tr', 'bl', 'br'] as const;
/** One quarter of the circle for each of the features 02 to 05. */
export const QUARTERS = BEYOND_CHAPTERS.slice(1, 5).map((c, i) => ({ ...c, seat: SEATS[i] }));

/**
 * The cover motif: the quarters sit apart, each turned the wrong way and linking to its feature.
 */
export default function Quartet({ lit, onLight, go }: {
  lit: string | null; onLight: (id: string | null) => void; go: (id: string) => void;
}) {
  return (
    <ul className="bd-quartet bd-quartet--apart" aria-label="The four features as pieces of one circle">
      {QUARTERS.map((q) => (
        <li key={q.id}>
          <button
            type="button" className={`bd-cell bd-t-${q.tone}${lit === q.id ? ' is-lit' : ''}`} onClick={() => go(q.id)}
            onPointerEnter={() => onLight(q.id)} onPointerLeave={() => onLight(null)}
            onFocus={() => onLight(q.id)} onBlur={() => onLight(null)}
          >
            <i className={`bd-q bd-q--${q.seat}`} aria-hidden="true" />
            <span className="mono">{q.n} {q.short}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}
