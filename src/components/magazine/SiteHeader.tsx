import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import MagazineHeader from './MagazineHeader';

/** Routes that bring their own independent navigation and must NOT get the site header:
 *  Oddments, and the full-screen case studies with their own close control. */
const ROUTES_WITHOUT_SITE_HEADER = ['/oddments', '/projects/'];

/**
 * The one persistent site header: the homepage's wordmark, links and theme switch,
 * fixed to the top on Home, About, Projects, Beyond, Resume and Contact.
 */
export default function SiteHeader() {
  const { pathname } = useLocation();
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    const on = () => setStuck(window.scrollY > 40);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  if (ROUTES_WITHOUT_SITE_HEADER.some((r) => pathname.startsWith(r))) return null;
  return (
    <div className={`site-header${stuck ? ' is-stuck' : ''}`}>
      <MagazineHeader />
    </div>
  );
}
