import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useLocation, useNavigate, useNavigationType } from 'react-router-dom';
import { CHAPTER, registerTransition, type Dest } from './chapters';
import '../../styles/page-transition.css';

type Phase = 'idle' | 'cover' | 'hold' | 'reveal';
/* the whole passage is about 1.1s: cover, change the page behind it, a short hold, uncover */
const COVER = 420;
const HOLD = 270;
const REVEAL = 430;

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function destOf(pathname: string): Dest {
  if (pathname.startsWith('/oddments')) return 'oddments';
  if (pathname.startsWith('/projects')) return 'projects';
  return 'home';
}

/**
 * A full-screen editorial passage between chapters, in the colours of the destination.
 * One at a time: links pressed while it runs are ignored, so passages never overlap.
 * Back / forward gets a brief uncover only, because the page has already changed by then.
 */
export default function PageTransition() {
  const navigate = useNavigate();
  const { pathname, key } = useLocation();
  const how = useNavigationType();
  const [phase, setPhase] = useState<Phase>('idle');
  const [dest, setDest] = useState<Dest>('home');
  const busy = useRef(false);
  const timers = useRef<number[]>([]);
  const here = useRef(pathname);
  here.current = pathname;

  const later = useCallback((ms: number, run: () => void) => { timers.current.push(window.setTimeout(run, ms)); }, []);
  const clear = useCallback(() => { timers.current.forEach(clearTimeout); timers.current = []; }, []);

  /** What actually changes the page, once the screen is covered. Always instant: the cover hides it. */
  const change = useCallback((d: Dest) => {
    if (d === 'oddments') {
      if (here.current !== '/oddments') navigate('/oddments');
      return;
    }
    if (here.current === '/') {
      if (d === 'home') window.scrollTo({ top: 0, behavior: 'instant' });
      else {
        const el = document.getElementById(d);
        el?.querySelector<HTMLElement>('[data-focus]')?.focus({ preventScroll: true });
        el?.scrollIntoView({ behavior: 'instant', block: 'start' });
      }
      return;
    }
    // arriving through the cover passage: the cover is the entrance, so the page does not replay its own
    navigate('/', { state: d === 'home' ? { covered: true } : { scrollTo: d, instant: true } });
  }, [navigate]);

  const run = useCallback((d: Dest) => {
    if (busy.current) return;
    if (reduced()) { change(d); return; }
    busy.current = true;
    setDest(d);
    setPhase('cover');
    later(COVER, () => { change(d); setPhase('hold'); });
    later(COVER + HOLD, () => setPhase('reveal'));
    later(COVER + HOLD + REVEAL, () => { setPhase('idle'); busy.current = false; });
  }, [change, later]);

  useEffect(() => registerTransition(run), [run]);
  useEffect(() => clear, [clear]);

  // browser Back / Forward: the page has already changed, so only the uncover is played
  const first = useRef(true);
  useLayoutEffect(() => {
    if (first.current) { first.current = false; return; }
    if (how !== 'POP' || busy.current || reduced() || destOf(pathname) === 'home') return;
    busy.current = true;
    setDest(destOf(pathname));
    setPhase('hold');
    later(150, () => setPhase('reveal'));
    later(150 + REVEAL, () => { setPhase('idle'); busy.current = false; });
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps

  if (phase === 'idle') return null;
  const c = CHAPTER[dest];
  return (
    <div className={`pt pt--${dest} pt--${phase}`} aria-hidden="true">
      <div className="pt__inner">
        {dest === 'home' && <img className="pt__emblem" src="/images/rp-emblem.webp" alt="" />}
        {dest !== 'home' && <img className="pt__corner" src="/images/rp-emblem.webp" alt="" />}
        <p className="pt__no">{c.no ? <><span>{c.no}</span> / </> : null}<i>{c.no ? 'Chapter' : (c.kicker ?? 'Rishika Popli')}</i></p>
        <h2 className="pt__title"><span>{c.title}</span></h2>
        <span className="pt__rule" />
      </div>
    </div>
  );
}
