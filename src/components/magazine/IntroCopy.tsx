import { Link } from 'react-router-dom';
import { COVER_COPY } from '../../data/magazine';

export default function IntroCopy() {
  return (
    <div className="intro" data-intro="copy">
      <div className="intro__desc">
        <div className="intro__rule" />
        <p className="intro__label">
          {COVER_COPY.descriptor.map((l) => (
            <span key={l} style={{ display: 'block' }}>
              {l}
            </span>
          ))}
        </p>
        <p className="intro__note">{COVER_COPY.note}</p>
      </div>
      <span className="intro__vrule" aria-hidden="true" />
      <nav className="coverlines" aria-label="On the cover">
        {COVER_COPY.coverlines.map((c) => (
          <Link key={c.to} to={c.to}>
            {c.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
