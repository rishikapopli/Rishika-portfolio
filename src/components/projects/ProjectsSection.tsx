import { useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Tile from './Tile';
import Showcase from './Showcase';
import Folio from '../magazine/Folio';
import { useProjectsMotion } from './useProjectsMotion';
import { CATEGORIES, GITHUB, PROJECTS, PROJECTS_INTRO, type Category } from '../../data/projects';
import { ABOUT } from '../../data/about';
import { homeReturn } from '../../hooks/homeReturn';
import { scrollToSection } from '../../hooks/scrollToSection';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import '../../styles/publication.css';
import '../../styles/projects.css';

type Sift = Category | 'All';
const inCategory = (c: Sift) => PROJECTS.filter((p) => c === 'All' || p.categories.includes(c));
const FILTERS: Sift[] = ['All', ...CATEGORIES.filter((c) => inCategory(c).length)];
const stacked = () => window.matchMedia('(max-width: 900px)').matches;

/**
 * Chapter 02 of the continuous scroll: a mosaic of the work beside the one being shown.
 * Pressing a piece puts it on the showcase; the showcase holds the ways further in.
 */
export default function ProjectsSection() {
  const root = useRef<HTMLElement>(null);
  const wall = useRef<HTMLDivElement>(null);
  const show = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { state } = useLocation();
  const [filter, setFilter] = useState<Sift>(() => (FILTERS.includes(homeReturn.filter as Sift) ? (homeReturn.filter as Sift) : 'All'));
  const [chosen, setChosen] = useState(() => (state as { returnTo?: string } | null)?.returnTo ?? homeReturn.slug);
  useProjectsMotion(root, reduced);

  const list = inCategory(filter);
  const shown = list.find((p) => p.slug === chosen) ?? list[0];
  const sift = (f: Sift) => {
    homeReturn.filter = f;
    setFilter(f);
  };

  /** scrolls so that an element sits just under the header */
  const bring = (el: HTMLElement | null) => {
    if (!el) return;
    const header = document.querySelector('.site-header')?.getBoundingClientRect().bottom ?? 0;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - header - 8, behavior: reduced ? 'instant' : 'smooth' });
  };
  const choose = (slug: string) => {
    setChosen(slug);
    // on a narrow page the showcase sits below the mosaic, so walk down to it
    if (stacked()) requestAnimationFrame(() => {
      show.current?.querySelector<HTMLElement>('#ps-name')?.focus({ preventScroll: true });
      bring(show.current);
    });
  };

  return (
    <section id="projects" className="pj pub" ref={root} aria-labelledby="pj-title">
      <div className="pj-main">
        <header className="pj-open">
          <Folio className="pj-chapter" label="Chapter 02 · Selected work" page="Page 02" data-hang />
          <h2 id="pj-title" className="pj-title" tabIndex={-1} data-focus data-hang>
            <b>Ideas</b> <span>into</span> <em>things.</em>
          </h2>
          <p className="pj-intro" data-hang>{PROJECTS_INTRO}</p>
        </header>

        <div className="pj-sift" role="group" aria-label="Show projects by category" data-hang>
          {FILTERS.map((f) => (
            <button key={f} type="button" aria-pressed={filter === f} onClick={() => sift(f)}>
              <span>{f}</span><sup className="mono">{inCategory(f).length}</sup>
            </button>
          ))}
          <a className="mono" href={GITHUB} target="_blank" rel="noreferrer">GitHub ↗</a>
        </div>
        <p className="pj-sr" aria-live="polite">{list.length} projects in the mosaic. Showing {shown.name}.</p>

        <div className="pm-spread">
          <div className="pm-wall" ref={wall}>
            <ul className="pm-mosaic" data-count={list.length <= 4 || list.length === 7 ? list.length : 'many'} key={filter}>
              {list.map((p, i) => <Tile key={p.slug} project={p} place={i} on={p.slug === shown.slug} onChoose={() => choose(p.slug)} />)}
            </ul>
          </div>
          <div id="pm-showcase" className="pm-show" ref={show}>
            <Showcase
              key={shown.slug}
              project={shown}
              onRead={() => { homeReturn.y = window.scrollY; homeReturn.slug = shown.slug; }}
              onBack={() => {
                wall.current?.querySelector<HTMLElement>(`[data-project="${shown.slug}"]`)?.focus({ preventScroll: true });
                bring(wall.current);
              }}
            />
          </div>
        </div>

        <a className="pj-next" href="#/" onClick={(e) => { e.preventDefault(); scrollToSection('about'); }}>
          <span className="mono">{ABOUT.label}</span>
          <span className="pj-next__line">{ABOUT.subtitle} <i aria-hidden="true">↓</i></span>
        </a>
      </div>
    </section>
  );
}
