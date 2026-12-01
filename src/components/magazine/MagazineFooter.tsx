import { Link } from 'react-router-dom';
import { COVER_COPY } from '../../data/magazine';
import { toChapter } from './coverLinks';

export default function MagazineFooter() {
  return (
    <footer className="mf">
      <Link to="/projects" className="mono mf__cue" data-intro="footer" onClick={toChapter('/projects')}>
        {COVER_COPY.footerCue} <i aria-hidden="true">↓</i>
      </Link>
      <span className="mono mf__right" data-intro="footer">{COVER_COPY.footerRight}</span>
    </footer>
  );
}
