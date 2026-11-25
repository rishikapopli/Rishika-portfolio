import Shot from './Shot';
import { EXCHANGE, VOICES, VOICE_QUOTE } from '../../data/beyond';
import type { OpenPanel } from './types';

/** 04 · The dark band. Three distinct ways of speaking on the left; cultural exchange as its own feature on the right. */
export default function Voices({ open }: { open: OpenPanel }) {
  return (
    <section id="bd-voices" className="bd-voices" data-bd aria-label="People, ideas and perspectives">
      <div className="bd-voices__bg" aria-hidden="true" />
      <div className="bd-wrap bd-voices__in">
        <header className="bd-head">
          <p className="mono bd-head__meta">04 / 05 · MUN, debating, public speaking &amp; cultural exchange</p>
          <h2 className="bd-h"><span>People, ideas <em>&amp; perspectives</em></span></h2>
        </header>

        <div className="bd-voices__grid">
          <div className="bd-voices__left">
            <p className="bd-voices__quote bd-ph" data-rv>“{VOICE_QUOTE}”</p>
            <ul className="bd-voicelist">
              {VOICES.map((v) => (
                <li key={v.id} data-rv>
                  <button type="button" className={`bd-voice bd-voice--${v.id}`} onClick={() => open('voice', v.id)} aria-label={`Open details: ${v.kind}`}>
                    <span className="bd-voice__mark" aria-hidden="true">{v.mark}</span>
                    <span className="bd-voice__body">
                      <span className="mono bd-voice__kind">{v.kind}</span>
                      <span className="bd-voice__event">{v.event}</span>
                      <span className="mono bd-voice__meta">{v.year} · {v.role}</span>
                    </span>
                    <span className="mono bd-voice__go" aria-hidden="true">Open ↗</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="bd-xchg" data-rv>
            <p className="mono bd-xchg__label">Cultural exchange</p>
            <button type="button" className="bd-xchg__stack" onClick={() => open('exchange', 'exchange')} aria-label="Open the cultural exchange story">
              {EXCHANGE.photos.map((p, i) => (<Shot key={i} photo={p} className={`bd-xchg__p bd-xchg__p${i + 1}`} />))}
            </button>
            <p className="bd-xchg__title">{EXCHANGE.programme}</p>
            <p className="mono bd-xchg__meta">{EXCHANGE.host} · {EXCHANGE.place} · {EXCHANGE.dates}</p>
            <button type="button" className="mono bd-btn bd-btn--solid" onClick={() => open('exchange', 'exchange')}>Open the story ↗</button>
          </div>
        </div>
      </div>
    </section>
  );
}
