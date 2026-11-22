import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, m } from 'framer-motion';
import ThemeToggle from './ThemeToggle';
import { NAV } from '../../data/magazine';

export default function MagazineHeader() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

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

  return (
    <header className="mh" data-intro="header">
      <Link to="/" className="mh__brand" aria-label="Rishika Popli — home">
        Rishika <span>Popli</span>
      </Link>

      <div className="mh__right">
        <nav className="mh__nav" aria-label="Primary">
          {NAV.map((item) => (
            <NavLink key={item.to} to={item.to} className="mh__link">
              {item.label}
            </NavLink>
          ))}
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
                <Link to={item.to}>{item.label}</Link>
              </m.div>
            ))}
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
