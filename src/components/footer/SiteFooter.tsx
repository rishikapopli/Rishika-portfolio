import { Link } from 'react-router-dom';
import { FOOTER } from '../../data/footer';
import FooterSeal from './FooterSeal';
import { NAV } from '../../data/magazine';
import { scrollToSection } from '../../hooks/scrollToSection';
import { goTo, isDest } from '../transition/chapters';
import '../../styles/closing.css';
import '../../styles/footer.css';

/** The final page of the issue. */
export default function SiteFooter() {
  const toTop = () => {
    if (goTo('home')) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.querySelector<HTMLElement>('.mh__brand')?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: still ? 'instant' : 'smooth' });
  };
  return (
    <footer className="ft">
      <div className="ft__wrap">
        <p className="ft__label mono"><span>The final page</span><span>Fin.</span></p>
        <div className="ft__stage">
          <p className="ft__farewell">
            <span>{FOOTER.farewell[0]}</span>{' '}
            <em>{FOOTER.farewell[1]}</em>
          </p>
          <img className="ft__flower" src={FOOTER.flower} alt="" aria-hidden="true" loading="lazy" />
        </div>

        <div className="ft__row">
          <div className="ft__id">
            <FooterSeal />
            <p className="ft__name">{FOOTER.name}</p>
            <p className="mono">{FOOTER.line}</p>
          </div>
          <nav className="ft__index" aria-label="Sections">
            {NAV.filter((n) => n.to !== '#home').map((n) =>
              n.to.startsWith('#') ? (
                <a key={n.to} href="#/" className="mono" onClick={(e) => { e.preventDefault(); const id = n.to.slice(1); if (isDest(id) && goTo(id)) return; scrollToSection(id); }}>{n.label}</a>
              ) : (
                <Link key={n.to} to={n.to} className="mono" onClick={(e) => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; if (n.to === '/oddments' && goTo('oddments')) e.preventDefault(); }}>{n.label}</Link>
              ),
            )}
          </nav>
          <button type="button" className="ft__top mono" onClick={toTop}><i aria-hidden="true">↑</i>Back to top</button>
        </div>

        <p className="ft__legal mono"><span>© {new Date().getFullYear()} {FOOTER.name}</span><span>{FOOTER.closing}</span></p>
      </div>
    </footer>
  );
}
