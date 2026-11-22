import { COVER_COPY } from '../../data/magazine';

export default function MagazineFooter() {
  return (
    <footer className="mf" data-intro="footer">
      <a href="#statement" className="mono mf__cue">
        {COVER_COPY.footerCue} <i aria-hidden="true">↓</i>
      </a>
      <span className="mono mf__right">{COVER_COPY.footerRight}</span>
    </footer>
  );
}
