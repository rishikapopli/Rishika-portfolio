import { useRef, useState, type KeyboardEvent } from 'react';
import Index from './Index';
import Stage from './Stage';
import { useProjectsMotion } from './useProjectsMotion';
import { GITHUB, PROJECTS, PROJECTS_INTRO, type Field, type Project } from '../../data/projects';
import { ABOUT } from '../../data/about';
import { scrollToSection } from '../../hooks/scrollToSection';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import '../../styles/projects.css';

type Sift = Field | 'All';
const FIELDS: Sift[] = ['All', ...new Set(PROJECTS.flatMap((p) => p.fields))];
const inField = (f: Sift) => PROJECTS.filter((p) => f === 'All' || p.fields.includes(f));
const numberOf = (p: Project) => PROJECTS.indexOf(p) + 1;

/** Chapter 02 of the continuous scroll: every project, shown on one stage. */
export default function ProjectsSection() {
  const root = useRef<HTMLElement>(null);
  const theatre = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [field, setField] = useState<Sift>('All');
  const [chosen, setChosen] = useState(PROJECTS[0].slug);
  const [tab, setTab] = useState(0);
  useProjectsMotion(root, reduced);

  const list = inField(field);
  const project = list.find((p) => p.slug === chosen) ?? list[0];
  const at = list.indexOf(project);
  const neighbour = (by: number) => list[(at + by + list.length) % list.length];

  /** puts a project on the stage and, if the stage is out of sight, walks down to it */
  const choose = (slug: string, bring: boolean) => {
    setChosen(slug);
    if (!bring) return;
    requestAnimationFrame(() => {
      const el = theatre.current;
      if (!el) return;
      const header = document.querySelector('.site-header')?.getBoundingClientRect().bottom ?? 0;
      const top = el.getBoundingClientRect().top;
      if (top > window.innerHeight * 0.45 || top < header - 4) {
        window.scrollTo({ top: top + window.scrollY - header, behavior: reduced ? 'instant' : 'smooth' });
      }
    });
  };

  const sift = (f: Sift) => {
    setField(f);
    const next = inField(f);
    if (!next.some((p) => p.slug === chosen)) setChosen(next[0].slug);
  };

  const keys = (e: KeyboardEvent) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    choose(neighbour(e.key === 'ArrowRight' ? 1 : -1).slug, false);
  };

  return (
    <section id="projects" className="pj" ref={root} aria-labelledby="pj-title">
      <div className="pj-main">
        <p className="mono pj-folio" aria-hidden="true"><span>Portfolio · Computer science &amp; AI</span><span>Page <b>02</b></span></p>

        <header className="pj-opening">
          <p className="mono pj-label" data-hang>Chapter 02 · Selected work · {PROJECTS.length} projects</p>
          <h2 id="pj-title" className="pj-title" tabIndex={-1} data-focus>
            <span><span data-title>The things</span></span>{' '}
            <span><span data-title><em>I’ve built</em></span></span>
          </h2>
          <p className="pj-intro" data-hang>{PROJECTS_INTRO}</p>
        </header>

        <div className="pj-sift" role="group" aria-label="Show projects by field" data-hang>
          {FIELDS.map((f) => (
            <button key={f} type="button" className="mono" aria-pressed={field === f} onClick={() => sift(f)}>
              {f} <sup>{inField(f).length}</sup>
            </button>
          ))}
          <a className="mono" href={GITHUB} target="_blank" rel="noreferrer">All on GitHub ↗</a>
        </div>

        <div data-hang>
          <Index key={field} list={list} numberOf={numberOf} chosen={project.slug} onChoose={(slug) => choose(slug, true)} />
        </div>

        {/* arrow keys walk the stage while focus is anywhere on it */}
        <div id="pj-theatre" className="pj-theatre" ref={theatre} onKeyDown={keys}>
          <Stage key={project.slug} project={project} number={numberOf(project)} total={PROJECTS.length} tab={tab} onTab={setTab} />

          {list.length > 1 && (
            <nav className="pj-turn" aria-label="Other projects">
              <button type="button" onClick={() => choose(neighbour(-1).slug, true)}><span className="mono">← Previous</span>{neighbour(-1).name}</button>
              <button type="button" onClick={() => choose(neighbour(1).slug, true)}><span className="mono">Next →</span>{neighbour(1).name}</button>
            </nav>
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
