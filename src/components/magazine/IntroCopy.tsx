import { Link } from 'react-router-dom';
import { COVER_COPY } from '../../data/magazine';
import { toChapter } from './coverLinks';

export default function IntroCopy() {
  return (
    <div className="intro" data-depth="5">
      <div className="intro__desc">
        <div className="intro__rule" data-intro="rule" />
        <p className="intro__label">
          {COVER_COPY.descriptor.map((l) => (
            <span key={l} data-intro="line" style={{ display: 'block' }}>
              {l}
            </span>
          ))}
        </p>
        <p className="intro__note" data-intro="line">{COVER_COPY.note}</p>
      </div>
      <span className="intro__vrule" aria-hidden="true" />
      <nav className="coverlines" aria-label="On the cover">
        {COVER_COPY.coverlines.map((c) => (
          <Link key={c.to} to={c.to} data-intro="coverline" data-cursor="read" onClick={toChapter(c.to)}>
            {c.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
