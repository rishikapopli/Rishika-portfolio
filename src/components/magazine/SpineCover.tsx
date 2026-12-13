import { useState } from 'react';
import { Link } from 'react-router-dom';
import { COLLAGE, COVER_COPY } from '../../data/magazine';
import { toChapter } from './coverLinks';
import MagazineFrame from './MagazineFrame';
import '../../styles/spine-cover.css';

/** Short forms of the cover lines, so all three fit on one line. */
const SHORT: Record<string, string> = { '/projects': 'Built', '/oddments': 'Oddments', '/beyond': 'Beyond' };

/** Where to crop each print so the person sits in the middle of the narrow frame. */
const FOCUS: Record<string, string> = { sunset: '30%', book: '38%', window: '54%', sea: '54%' };

/**
 * The cover on phones: the name runs up the side like a book spine, beside one tall
 * photograph. Tapping the photograph shows the next one.
 */
export default function SpineCover() {
  const [at, setAt] = useState(0);
  const next = () => setAt((i) => (i + 1) % COLLAGE.length);

  return (
    <section id="home" className="spc" aria-label="Cover">
      {/* the same ground as the wide cover: blush wash by day, plum stripes by night */}
      <div className="cover__wash" aria-hidden="true" />
      <div className="cover__stripes" aria-hidden="true" />
      <MagazineFrame />
      <div className="spc__body">
        <button type="button" className="spc__photo" onClick={next} aria-label={`Photograph ${at + 1} of ${COLLAGE.length}. Show the next one`}>
          {COLLAGE.map((p, i) => (
            <img key={p.id} src={p.src} alt={i === at ? p.alt : ''} className={i === at ? 'is-on' : undefined} style={{ objectPosition: `${FOCUS[p.id] ?? '50%'} 50%` }} />
          ))}
        </button>

        {/* the purple flower is tucked onto the top of the name, so the two are wrapped together */}
        <div className="spc__spine">
          <h1 className="spc__name" aria-label="Rishika Popli">
            <span aria-hidden="true">Rishi<b className="ltr-fine" data-ch="k">k</b><b className="ltr-fine" data-ch="a">a</b></span>
            <em aria-hidden="true">Popli</em>
          </h1>
          <img className="spc__flower spc__flower--lavender" src="/images/collage/flower-lavender.webp" alt="" />
        </div>

        <img className="spc__flower spc__flower--daisy" src="/images/collage/flower-frangipani.webp" alt="" />
        <img className="spc__flower spc__flower--hydrangea" src="/images/collage/flower-pinkcluster.webp" alt="" />
      </div>

      <div className="spc__dots" aria-hidden="true">
        {COLLAGE.map((p, i) => <i key={p.id} className={i === at ? 'is-on' : undefined} />)}
        <span>Tap the photo</span>
      </div>

      <p className="spc__role">{COVER_COPY.descriptor.join(' ')}</p>

      <nav className="spc__links" aria-label="On the cover">
        {COVER_COPY.coverlines.map((c) => (
          <Link key={c.to} to={c.to} onClick={toChapter(c.to)} aria-label={c.label}>
            {SHORT[c.to] ?? c.label}
          </Link>
        ))}
      </nav>
    </section>
  );
}
