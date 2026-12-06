import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, m } from 'framer-motion';
import ThemeToggle from './ThemeToggle';
import { NAV } from '../../data/magazine';
import { goTo, isDest } from '../transition/chapters';

const SECTION_IDS = NAV.filter((n) => n.to.startsWith('#')).map((n) => n.to.slice(1));

/** The one site header. Section links scroll the continuous page; Oddments is a separate route. */
export default function MagazineHeader() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const onHome = pathname === '/';

  // scroll-spy: the active item is the last chapter whose top has risen past 60% of the viewport (so a chapter counts as current once it fills the lower part of the screen)
  useEffect(() => {
    if (!onHome) {
      // a case study belongs to Projects
      setActive(pathname.startsWith('/projects/') ? 'projects' : '');
      return;
    }
    let raf = 0;
    const on = () => {
      raf = 0;
      const line = window.innerHeight * 0.6;
      let cur = '';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) cur = id;
      }
      // a short last chapter may never reach the line, so the end of the page belongs to it
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) cur = SECTION_IDS[SECTION_IDS.length - 1];
      setActive(cur);
    };
    const tick = () => { if (!raf) raf = requestAnimationFrame(on); };
    on();
    window.addEventListener('scroll', tick, { passive: true });
    window.addEventListener('resize', tick);
    return () => {
      window.removeEventListener('scroll', tick);
      window.removeEventListener('resize', tick);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [onHome, pathname]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = '';
    };
  }, [open]);

  const toSection = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    if (isDest(id) && goTo(id)) return;
    if (onHome) document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    else navigate('/', { state: { scrollTo: id } });
  };
  const toTop = (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    if (goTo('home')) return;
    if (onHome) window.scrollTo({ top: 0, behavior: 'smooth' });
    else navigate('/');
  };
  /** Oddments is a separate page; it still gets the passage, and keeps ordinary link behaviour for modified clicks */
  const toRoute = (e: React.MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    setOpen(false);
    if (!goTo('oddments')) navigate('/oddments');
  };

  return (
    <header className="mh">
      <Link to="/" className="mh__brand" aria-label="Rishika Popli — back to the cover" onClick={toTop}>
        Rishika <span>Popli</span>
      </Link>

      <div className="mh__right">
        <nav className="mh__nav" aria-label="Primary">
          {NAV.map((item) =>
            item.to.startsWith('#') ? (
              <a key={item.to} href="#/" className="mh__link" aria-current={active === item.to.slice(1) ? 'true' : undefined} onClick={toSection(item.to.slice(1))}>
                {item.label}
              </a>
            ) : (
              <NavLink key={item.to} to={item.to} className="mh__link mh__link--oddments" onClick={toRoute}>
                {item.label}
              </NavLink>
            ),
          )}
        </nav>
        <ThemeToggle />
        <button
          type="button"
          className="mh__menu-btn"
          aria-expanded={open}
          aria-controls="menu-sheet"
          onClick={() => setOpen((o) => !o)}
          style={{ position: 'relative', zIndex: 90 }}
        >
          {open ? 'Close ×' : 'Index ↗'}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <m.nav
            id="menu-sheet"
            className="menu-sheet"
            aria-label="Index"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.7, ease: [0.7, 0, 0.2, 1] }}
          >
            {NAV.map((item, i) => (
              <m.div
                key={item.to}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0, transition: { delay: 0.25 + i * 0.05, duration: 0.6 } }}
                exit={{ opacity: 0 }}
              >
                {item.to.startsWith('#') ? (
                  <a href="#/" onClick={toSection(item.to.slice(1))}>{item.label}</a>
                ) : (
                  <Link to={item.to} className="mh__link--oddments" onClick={toRoute}>{item.label}</Link>
                )}
              </m.div>
            ))}
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
