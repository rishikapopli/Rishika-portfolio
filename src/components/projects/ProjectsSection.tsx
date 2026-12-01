import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ProjectPreview from './ProjectPreview';
import { PROJECTS, PROJECT_FILTERS, PROJECTS_INTRO } from '../../data/projects';
import { ABOUT } from '../../data/about';
import { scrollToSection } from '../../hooks/scrollToSection';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import '../../styles/projects.css';

gsap.registerPlugin(ScrollTrigger);

/** true at desktop widths, where the preview sits in its own column */
function useWide() {
  const q = '(min-width: 900px)';
  const [w, setW] = useState(() => typeof window !== 'undefined' && window.matchMedia(q).matches);
  useEffect(() => {
    const mq = window.matchMedia(q);
    const f = () => setW(mq.matches);
    mq.addEventListener('change', f);
    return () => mq.removeEventListener('change', f);
  }, []);
  return w;
}

/** Chapter 02 of the continuous scroll. A ledger on the left, a preview that answers it on the right. */
export default function ProjectsSection() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const wide = useWide();
  const [filter, setFilter] = useState<(typeof PROJECT_FILTERS)[number]>('All');
  const [hover, setHover] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string | null>(null);

  const list = PROJECTS.filter((p) => filter === 'All' || p.category === filter);
  const shown = hover ?? pinned;
  const active = list.find((p) => p.slug === shown) ?? null;

  useLayoutEffect(() => {
    const el = root.current;
    if (!el || reduced) return;
    const ctx = gsap.context(() => {
      const st = { trigger: el, start: 'top 70%' };
      gsap.from('.pj-title [data-ln]', { yPercent: 115, duration: 1.2, ease: 'power4.out', scrollTrigger: st });
      gsap.from('.pj-label, .pj-intro, .pj-filters', { opacity: 0, y: 16, duration: 1, stagger: 0.1, delay: 0.3, ease: 'power3.out', scrollTrigger: st });
      gsap.from('.pj-item', { opacity: 0, y: 22, duration: 0.9, stagger: 0.09, ease: 'power3.out', scrollTrigger: { trigger: '.pj-list', start: 'top 85%' } });
    }, el);
    return () => ctx.revert();
  }, [reduced]);

  const step = (d: -1 | 1) => {
    if (!active) return;
    const i = list.indexOf(active);
    setHover(null);
    setPinned(list[(i + d + list.length) % list.length].slug);
  };
  const pick = (slug: string) => setPinned((cur) => (cur === slug ? null : slug));
  const changeFilter = (f: typeof filter) => {
    setFilter(f);
    setHover(null);
    setPinned((cur) => (cur && PROJECTS.find((p) => p.slug === cur && (f === 'All' || p.category === f)) ? cur : null));
  };

  return (
    <section id="projects" className="pj" ref={root} aria-label="Projects">
      <div className="pj-main">
        <p className="mono pj-folio" aria-hidden="true"><span>Portfolio · Computer science &amp; AI</span><span>Page <b>02</b></span></p>
        <div className="pj-grid">
          <div className="pj-left">
            <p className="mono pj-label">Chapter 02 · Selected work</p>
            <h2 className="pj-title"><span className="pj-ln"><span data-ln>The things <em>I’ve built</em></span></span></h2>
            <p className="pj-intro">{PROJECTS_INTRO}</p>

            <div className="pj-filters" role="tablist" aria-label="Filter projects by discipline">
              {PROJECT_FILTERS.map((f) => (
                <button key={f} type="button" role="tab" aria-selected={filter === f} className={`mono pj-filter${filter === f ? ' on' : ''}`} onClick={() => changeFilter(f)}>
                  {f}
                </button>
              ))}
            </div>

            <ol className="pj-list" key={filter} onPointerLeave={() => setHover(null)}>
              {list.map((p) => {
                const i = PROJECTS.indexOf(p);
                const on = shown === p.slug;
                return (
                  <li key={p.slug} className={`pj-item${on ? ' on' : ''}${pinned === p.slug ? ' pinned' : ''}${p.reserved ? ' reserved' : ''}`}>
                    <button
                      type="button"
                      className="pj-row"
                      aria-expanded={on}
                      onPointerEnter={(e) => { if (e.pointerType === 'mouse') setHover(p.slug); }}
                      onFocus={() => setHover(p.slug)}
                      onBlur={() => setHover(null)}
                      onClick={() => pick(p.slug)}
                    >
                      <span className="mono pj-row__n">{String(i + 1).padStart(2, '0')}</span>
                      <span className="pj-row__name">{p.name}</span>
                      <span className="mono pj-row__disc">{p.category}</span>
                      <span className="mono pj-row__year">{p.year}</span>
                      <span className="pj-row__arrow" aria-hidden="true">→</span>
                    </button>
                    {!wide && (
                      <div className="pj-inline" data-open={on}>
                        <div className="pj-inline__in">{on && <ProjectPreview project={p} index={i} />}</div>
                      </div>
                    )}
                  </li>
                );
              })}
            </ol>
          </div>

          {wide && (
            <aside className="pj-right" aria-label="Project preview">
              {active ? (
                <div className="pj-stage" key={active.slug}>
                  <ProjectPreview project={active} index={PROJECTS.indexOf(active)} onStep={list.length > 1 ? step : undefined} />
                </div>
              ) : (
                <p className="mono pj-hint"><span>Hover a project</span> to read it here.<br />Click to keep it open.</p>
              )}
            </aside>
          )}
        </div>

        <a className="pj-next" href="#/" onClick={(e) => { e.preventDefault(); scrollToSection('about'); }}>
          <span className="mono">{ABOUT.label}</span>
          <span className="pj-next__line">{ABOUT.subtitle} <i aria-hidden="true">↓</i></span>
        </a>
      </div>
    </section>
  );
}
