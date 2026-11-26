import { useEffect, useState } from 'react';
import { BEYOND_CHAPTERS } from '../../data/beyond';

/** Quiet progress for the Beyond chapters. Not a navbar: it only exists while Beyond is on screen. */
export default function Progress({ reduced }: { reduced: boolean }) {
  const [active, setActive] = useState(0);
  const [shown, setShown] = useState(false);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const root = document.getElementById('beyond');
    if (!root) return;
    const vis = new IntersectionObserver(([e]) => { setShown(e.isIntersecting); if (!e.isIntersecting) setMenu(false); }, { rootMargin: '-35% 0px -35% 0px' });
    vis.observe(root);
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) setActive(BEYOND_CHAPTERS.findIndex((c) => c.id === e.target.id)); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    BEYOND_CHAPTERS.forEach((c) => { const el = document.getElementById(c.id); if (el) io.observe(el); });
    return () => { vis.disconnect(); io.disconnect(); };
  }, []);

  // while Beyond fills the screen, the page grain is lifted so its flat colours stay crisp
  useEffect(() => {
    document.documentElement.classList.toggle('bd-in-view', shown);
    return () => document.documentElement.classList.remove('bd-in-view');
  }, [shown]);

  const go = (id: string) => {
    setMenu(false);
    document.getElementById(id)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  };
  const cur = BEYOND_CHAPTERS[Math.max(0, active)];

  return (
    <nav className={`bd-prog${shown ? ' is-on' : ''}${active <= 0 ? ' is-first' : ''}`} aria-label="Beyond chapters">
      <p className="mono bd-prog__page" aria-hidden="true">{cur.n}</p>
      <ol className="bd-prog__rail">
        {BEYOND_CHAPTERS.map((c, i) => (
          <li key={c.id}>
            <button type="button" className={`bd-prog__tick bd-t-${c.tone}${i === active ? ' on' : ''}`} onClick={() => go(c.id)} aria-current={i === active ? 'step' : undefined} tabIndex={shown ? 0 : -1}>
              <span className="mono bd-prog__lab">{c.n} {c.short}</span><i aria-hidden="true" />
            </button>
          </li>
        ))}
      </ol>
      <div className="bd-prog__pill">
        <button type="button" className="mono bd-prog__cur" aria-expanded={menu} onClick={() => setMenu((m) => !m)} tabIndex={shown ? 0 : -1}>
          {cur.n} / {String(BEYOND_CHAPTERS.length).padStart(2, '0')} · {cur.short} <span aria-hidden="true">{menu ? '×' : '+'}</span>
        </button>
        {menu && (
          <ul className="bd-prog__menu">
            {BEYOND_CHAPTERS.map((c, i) => (
              <li key={c.id}><button type="button" className={`mono${i === active ? ' on' : ''}`} onClick={() => go(c.id)}>{c.n} · {c.title}</button></li>
            ))}
          </ul>
        )}
      </div>
    </nav>
  );
}
