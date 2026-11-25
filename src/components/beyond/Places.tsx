import Shot from './Shot';
import { PLACES } from '../../data/beyond';
import type { OpenPanel } from './types';

/** 05 · A photographic atlas. Placements repeat every five photographs, so the journal can keep growing. */
export default function Places({ open }: { open: OpenPanel }) {
  const countries = Array.from(new Set(PLACES.map((p) => p.country)));
  return (
    <section id="bd-places" className="bd-places" data-bd aria-label="Places along the way">
      <div className="bd-wrap">
        <header className="bd-head">
          <p className="mono bd-head__meta">05 / 05 · Travel journal</p>
          <h2 className="bd-h"><span>Places <em>along the way</em></span></h2>
          <p className="mono bd-places__idx">{PLACES.length} destinations · {countries.join(' / ')}</p>
        </header>
        <ul className="bd-atlas">
          {PLACES.map((p, n) => (
            <li key={p.id} data-rv>
              <button type="button" className="bd-pl" onClick={() => open('place', p.id)} aria-label={`Open story: ${p.name}, ${p.country}`}>
                <Shot photo={p.photo} className="bd-pl__shot" />
                <span className="bd-pl__cap">
                  <span className="mono">{String(n + 1).padStart(2, '0')} · {p.country}</span>
                  <span className="bd-pl__name">{p.name}</span>
                  <span className="mono bd-pl__note">{p.note}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
