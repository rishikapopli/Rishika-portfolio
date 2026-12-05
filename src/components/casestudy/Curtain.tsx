import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { useLocation, useNavigate, useNavigationType } from 'react-router-dom';
import { hang, type Journey } from './journey';
import { coloursOf } from './palette';
import { PROJECTS, numberOf, two } from '../../data/projects';
import { homeReturn } from '../../hooks/homeReturn';
import '../../styles/curtain.css';

type Scene = { journey: Journey; phase: 'close' | 'open' };
const CLOSE = 700;
const OPEN = 800;

/**
 * The passage between pages. Two covers in the project's colours close, the page changes behind
 * them, and they dissolve into a chapter or part again on the way home. The browser's own Back
 * gets the parting half.
 */
export default function Curtain() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const how = useNavigationType();
  const [scene, setScene] = useState<Scene | null>(null);
  const busy = useRef(false);
  const timers = useRef<number[]>([]);
  const last = useRef(pathname);
  const later = useCallback((ms: number, run: () => void) => { timers.current.push(window.setTimeout(run, ms)); }, []);

  const lift = useCallback((journey: Journey, wait: number) => {
    later(wait, () => setScene({ journey, phase: 'open' }));
    later(wait + OPEN, () => { setScene(null); busy.current = false; });
  }, [later]);

  useEffect(() => {
    hang((journey) => {
      if (busy.current) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        navigate(journey.to, { state: journey.state });
        return;
      }
      busy.current = true;
      setScene({ journey, phase: 'close' });
      later(CLOSE, () => {
        navigate(journey.to, { state: journey.state });
        // the homepage needs a moment to put the reader back in their place
        lift(journey, journey.to === '/' ? 560 : 140);
      });
    });
    return () => hang(null);
  }, [navigate, later, lift]);

  useEffect(() => () => timers.current.forEach(window.clearTimeout), []);

  useLayoutEffect(() => {
    const from = last.current;
    last.current = pathname;
    if (busy.current || how !== 'POP' || pathname !== '/' || !from.startsWith('/projects/')) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const project = PROJECTS.find((p) => from.endsWith(`/${p.slug}`)) ?? PROJECTS.find((p) => p.slug === homeReturn.slug);
    if (!project) return;
    const journey = { to: '/', project };
    busy.current = true;
    setScene({ journey, phase: 'close' });
    lift(journey, 520);
  }, [pathname, how, lift]);

  if (!scene) return null;
  const { project: p, from, to } = scene.journey;
  const n = numberOf(p);
  const c = coloursOf(p, n);
  return (
    <div
      className={`curtain curtain--${scene.phase} curtain--${to === '/' ? 'leave' : 'enter'}${from || scene.phase === 'open' ? '' : ' curtain--still'}`}
      style={{ '--cv': c.paper, '--cd': c.deep } as CSSProperties}
      aria-hidden="true"
    >
      <div className="curtain__half"><p>{to === '/' ? 'Back to Projects' : `Chapter ${two(n)}`}</p></div>
      <div className="curtain__half curtain__half--low"><p>{p.name}</p></div>
    </div>
  );
}
