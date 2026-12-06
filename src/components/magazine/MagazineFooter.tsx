import { Link } from 'react-router-dom';
import { COVER_COPY } from '../../data/magazine';
import { toChapter } from './coverLinks';

export default function MagazineFooter() {
  return (
    <footer className="mf">
      <Link to="/about" className="mono mf__cue" data-intro="footer" onClick={toChapter('/about')}>
        {COVER_COPY.footerCue} <i aria-hidden="true">↓</i>
      </Link>
      <nav className="mf__links mono" data-intro="footer" aria-label="Find me elsewhere">
        <a href="https://www.linkedin.com/in/rishikapopli" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href="https://github.com/rishikapopli" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href="mailto:rishikapopli07@gmail.com">Email</a>
      </nav>
    </footer>
  );
}
