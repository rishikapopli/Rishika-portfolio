import { useEffect, useRef } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import Section from '../components/casestudy/Section';
import Text from '../components/casestudy/Text';
import Gallery from '../components/casestudy/Gallery';
import { Layers, Path } from '../components/casestudy/Diagrams';
import { useChapter } from '../components/casestudy/useChapter';
import { PROJECTS, numberOf, two, type Project } from '../data/projects';
import '../styles/publication.css';
import '../styles/casestudy.css';

const CHAPTERS = [
  ['intro', 'Introduction'],
  ['problem', 'Overview and problem'],
  ['why', 'Why it was created'],
  ['research', 'Research and ideation'],
  ['solution', 'Solution and features'],
  ['architecture', 'Technical architecture'],
  ['stack', 'Technology stack'],
  ['role', 'My contribution'],
  ['challenges', 'Challenges and decisions'],
  ['screens', 'Screens and demo'],
  ['results', 'Results and learnings'],
  ['links', 'Code and links'],
] as const;
type Chapter = (typeof CHAPTERS)[number][0];
const head = (id: Chapter) => {
  const i = CHAPTERS.findIndex(([c]) => c === id);
  return { id: `cs-${id}`, number: two(i + 1), title: CHAPTERS[i][1] };
};

/** a place within the page; the router owns the address bar, so these are buttons */
function walkTo(id: Chapter) {
  const el = document.getElementById(`cs-${id}`);
  if (!el) return;
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.querySelector<HTMLElement>('h1, h2')?.focus({ preventScroll: true });
  if (id === 'intro') window.scrollTo({ top: 0, behavior: still ? 'instant' : 'smooth' });
  else el.scrollIntoView({ behavior: still ? 'instant' : 'smooth', block: 'start' });
}

/** /projects/:slug — one project's whole story, on its own page. */
export default function CaseStudyPage() {
  const { slug } = useParams();
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return <Navigate to="/" state={{ scrollTo: 'projects' }} replace />;
  return <Study key={project.slug} p={project} />;
}

function Study({ p }: { p: Project }) {
  const name = useRef<HTMLHeadingElement>(null);
  const current = useChapter() || 'cs-intro';
  const n = numberOf(p);
  const previous = PROJECTS[(n - 2 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[n % PROJECTS.length];

  useEffect(() => {
    const was = document.title;
    document.title = `${p.name} · Case study · Rishika Popli`;
    name.current?.focus({ preventScroll: true });
    return () => { document.title = was; };
  }, [p]);

  return (
    <div className="mag cs-page">
      <article className="cs pub">
        {/* odd and even studies mirror one another, each on its project's own ground */}
        <header id="cs-intro" className={`cs-intro tone-${p.tone}${n % 2 === 0 ? ' is-mirrored' : ''}`} data-chapter>
          <div className="cs-wrap">
            <p className="cs-bar mono">
              <Link to="/" state={{ returnTo: p.slug }}>← All projects</Link>
              <span>Case study {two(n)} / {two(PROJECTS.length)}</span>
            </p>

            <div className="cs-hero">
              <div className="cs-hero__main">
                <p className="cs-kind mono">{p.kind} · {p.year}</p>
                <h1 ref={name} className="cs-name" tabIndex={-1}>{p.name}</h1>
                <p className="cs-tagline">{p.tagline}</p>
                <p className="cs-summary">{p.summary}</p>
                <ul className="cs-actions">
                  {p.live && <li><a href={p.live} target="_blank" rel="noreferrer">Live demo ↗</a></li>}
                  {p.repos.map((r) => <li key={r.url}><a href={r.url} target="_blank" rel="noreferrer">GitHub · {r.label} ↗</a></li>)}
                </ul>
              </div>
              <dl className="cs-meta">
                <div><dt className="mono">Project type</dt><dd>{p.projectType}</dd></div>
                <div><dt className="mono">Where it stands</dt><dd>{p.status}</dd></div>
                <div><dt className="mono">Built with</dt><dd className="cs-chips">{p.tags.map((t) => <span key={t} className="mono">{t}</span>)}</dd></div>
              </dl>
            </div>
          </div>
        </header>

        <div className="cs-wrap cs-body">
          <nav className="cs-contents" aria-label="In this case study">
            <p className="mono">{CHAPTERS.findIndex(([c]) => `cs-${c}` === current) + 1} / {CHAPTERS.length}</p>
            <ol>
              {CHAPTERS.map(([id, title], i) => (
                <li key={id}>
                  <button type="button" aria-current={current === `cs-${id}` ? 'true' : undefined} onClick={() => walkTo(id)}>
                    <span className="mono">{two(i + 1)}</span>{title}
                  </button>
                </li>
              ))}
            </ol>
          </nav>

          <div className="cs-main">
            <Section {...head('problem')}>
              <p className="cs-pull">{p.problem.lead}</p>
              {p.problem.body.map((t) => <p key={t} className="cs-p"><Text>{t}</Text></p>)}
              <dl className="cs-pair">
                <div><dt className="mono">Who feels it</dt><dd><Text>{p.problem.who}</Text></dd></div>
                <div><dt className="mono">Where existing ways fall short</dt><dd><Text>{p.problem.gaps}</Text></dd></div>
              </dl>
            </Section>

            <Section {...head('why')}>
              <p className="cs-pull"><Text>{p.why}</Text></p>
            </Section>

            <Section {...head('research')}>
              {p.research.known.map((t) => <p key={t} className="cs-p">{t}</p>)}
              <p className="cs-p"><Text>{p.research.supply}</Text></p>
            </Section>

            <Section {...head('solution')}>
              <p className="cs-pull">{p.solution.vision}</p>
              <h3 className="mono">How it works</h3>
              <ol className="cs-steps">{p.solution.how.map((t) => <li key={t}>{t}</li>)}</ol>
              <h3 className="mono">What sets it apart</h3>
              <dl className="cs-distinct">
                {p.solution.distinct.map((d) => <div key={d.title}><dt>{d.title}</dt><dd>{d.text}</dd></div>)}
              </dl>
              <h3 className="mono">Core features</h3>
              <ol className="cs-features">
                {p.features.map((f) => <li key={f.title}><h4>{f.title}</h4><p>{f.text}</p></li>)}
              </ol>
            </Section>

            <Section {...head('architecture')}>
              <p className="cs-p">{p.architecture.intro}</p>
              <Layers tiers={p.architecture.tiers} name={p.name} />
              {p.architecture.flows.map((f) => <Path key={f.title} flow={f} />)}
              {p.code && (
                <figure className="cs-code">
                  <p className="mono">From <a href={p.code.url} target="_blank" rel="noreferrer">{p.code.file} ↗</a></p>
                  <pre tabIndex={0}><code>{p.code.text}</code></pre>
                  <figcaption>{p.code.caption}</figcaption>
                </figure>
              )}
            </Section>

            <Section {...head('stack')}>
              <dl className="cs-stack">
                {p.stack.map((s) => <div key={s.role}><dt className="mono">{s.role}</dt><dd>{s.items}</dd></div>)}
              </dl>
            </Section>

            <Section {...head('role')}>
              <p className="cs-pull">{p.role.summary}</p>
              {p.role.points.map((t) => <p key={t} className="cs-p">{t}</p>)}
              <p className="cs-p"><Text>{p.role.supply}</Text></p>
            </Section>

            <Section {...head('challenges')}>
              <p className="cs-note">Engineering problems visible in the code and its documents, and how the project handles them.</p>
              <ol className="cs-challenges">
                {p.challenges.items.map((c) => (
                  <li key={c.title}>
                    <h3>{c.title}</h3>
                    <dl>
                      <div><dt className="mono">The problem</dt><dd>{c.challenge}</dd></div>
                      <div><dt className="mono">The decision</dt><dd>{c.approach}</dd></div>
                    </dl>
                  </li>
                ))}
              </ol>
              <p className="cs-p"><Text>{p.challenges.supply}</Text></p>
            </Section>

            <Section {...head('screens')}>
              <Gallery project={p} />
            </Section>

            <Section {...head('results')}>
              <h3 className="mono">What can be verified</h3>
              <ul className="cs-verified">{p.outcomes.verified.map((t) => <li key={t}>{t}</li>)}</ul>
              {p.outcomes.supply.map((t) => <p key={t} className="cs-p"><Text>{t}</Text></p>)}
              <h3 className="mono">What I learned</h3>
              <p className="cs-p"><Text>{p.learnings}</Text></p>
            </Section>

            <Section {...head('links')}>
              <ul className="cs-resources">
                {[...(p.live ? [{ label: 'Live demo', url: p.live }] : []), ...p.repos.map((r) => ({ label: `GitHub · ${r.label}`, url: r.url })), ...p.docs].map((l) => (
                  <li key={l.url}>
                    <a href={l.url} target="_blank" rel="noreferrer"><span>{l.label}</span><small className="mono">{l.url.replace('https://', '').replace('/blob/main', '')}</small><i aria-hidden="true">↗</i></a>
                  </li>
                ))}
              </ul>
            </Section>
          </div>
        </div>

        <nav className="cs-wrap cs-turn" aria-label="Other case studies">
          <Link to={`/projects/${previous.slug}`} className={`tone-${previous.tone}`}><span className="mono">← Previous</span>{previous.name}</Link>
          <Link className="cs-turn__all" to="/" state={{ returnTo: p.slug }}><span className="mono">Index</span>All projects</Link>
          <Link to={`/projects/${next.slug}`} className={`tone-${next.tone}`}><span className="mono">Next →</span>{next.name}</Link>
        </nav>
      </article>
    </div>
  );
}
