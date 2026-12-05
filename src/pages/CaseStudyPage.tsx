import { useEffect, useRef, type CSSProperties, type MouseEvent } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import Cover from '../components/casestudy/Cover';
import Section from '../components/casestudy/Section';
import Text from '../components/casestudy/Text';
import Gallery from '../components/casestudy/Gallery';
import { Layers, Path } from '../components/casestudy/Diagrams';
import { useChapter } from '../components/casestudy/useChapter';
import { coloursOf } from '../components/casestudy/palette';
import { travel, travelOn } from '../components/casestudy/journey';
import { PROJECTS, numberOf, two, type Project } from '../data/projects';
import { homeReturn } from '../hooks/homeReturn';
import '../styles/publication.css';
import '../styles/casestudy.css';

const PARTS = [
  ['overview', 'Overview', 'The project, in short'],
  ['problem', 'Problem', 'What was in the way'],
  ['approach', 'Approach', 'The idea and its shape'],
  ['process', 'Process', 'How it works, and what it took'],
  ['technology', 'Technology', 'What it is made of'],
  ['outcomes', 'Outcomes', 'Where it landed'],
] as const;
type Part = (typeof PARTS)[number][0];
const head = (id: Part) => {
  const i = PARTS.findIndex(([c]) => c === id);
  return { id: `cs-${id}`, number: two(i + 1), title: PARTS[i][1], lead: PARTS[i][2] };
};

/** /projects/:slug — each project opens as its own editorial chapter. */
export default function CaseStudyPage() {
  const { slug } = useParams();
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return <Navigate to="/" state={{ scrollTo: 'projects' }} replace />;
  return <Study key={project.slug} p={project} />;
}

function Study({ p }: { p: Project }) {
  const name = useRef<HTMLHeadingElement>(null);
  const current = useChapter() || 'cs-cover';
  const n = numberOf(p);
  const c = coloursOf(p, n);
  const previous = PROJECTS[(n - 2 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[n % PROJECTS.length];
  const nextColours = coloursOf(next, numberOf(next));
  const leave = { to: '/', state: { returnTo: p.slug }, project: p };
  const close = (e: MouseEvent<HTMLElement>) => travelOn(e, leave);
  const turn = (to: Project) => (e: MouseEvent<HTMLElement>) => {
    homeReturn.slug = to.slug;
    homeReturn.y = null;
    travelOn(e, { to: `/projects/${to.slug}`, project: to });
  };

  useEffect(() => {
    const was = document.title;
    document.title = `${p.name} · Case study · Rishika Popli`;
    name.current?.focus({ preventScroll: true });
    // Escape closes the study
    const on = (e: KeyboardEvent) => { if (e.key === 'Escape' && !e.defaultPrevented) travel({ ...leave }); };
    window.addEventListener('keydown', on);
    return () => { document.title = was; window.removeEventListener('keydown', on); };
  }, [p]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="mag cs-page">
      <article className="cs pub" style={{ '--cv': c.paper, '--cd': c.deep } as CSSProperties}>
        <nav className="cs-bar" data-solid={current !== 'cs-cover' || undefined} aria-label="Case study">
          <Link to="/" state={{ returnTo: p.slug }} onClick={close}>Back to Projects</Link>
          <p aria-hidden="true">{current === 'cs-cover' ? `Chapter ${two(n)}` : p.name}</p>
          <Link to="/" state={{ returnTo: p.slug }} onClick={close} aria-label="Close case study">Close <span aria-hidden="true">✕</span></Link>
        </nav>

        <Cover ref={name} project={p} />

        <Section {...head('overview')}>
              <p className="cs-lede">{p.summary}</p>
              <dl className="cs-facts">
                <div><dt className="mono">Project type</dt><dd>{p.projectType}</dd></div>
                <div><dt className="mono">Built with</dt><dd>{p.tags.join(', ')}</dd></div>
                <div><dt className="mono">Where it stands</dt><dd>{p.status}</dd></div>
              </dl>
              <ul className="cs-ways">
                {p.live && <li><a href={p.live} target="_blank" rel="noreferrer">Live site ↗</a></li>}
                {p.repos.map((r) => <li key={r.url}><a href={r.url} target="_blank" rel="noreferrer">GitHub · {r.label} ↗</a></li>)}
              </ul>
              <h3 className="mono">My role</h3>
              <p className="cs-pull">{p.role.summary}</p>
              {p.role.points.map((t) => <p key={t} className="cs-p">{t}</p>)}
              <p className="cs-p"><Text>{p.role.supply}</Text></p>
        
        </Section>

        <Section {...head('problem')}>
              <p className="cs-pull">{p.problem.lead}</p>
              {p.problem.body.map((t) => <p key={t} className="cs-p"><Text>{t}</Text></p>)}
              <dl className="cs-pair">
                <div><dt className="mono">Who feels it</dt><dd><Text>{p.problem.who}</Text></dd></div>
                <div><dt className="mono">Where existing ways fall short</dt><dd><Text>{p.problem.gaps}</Text></dd></div>
              </dl>
        
        </Section>

        <Section {...head('approach')}>
              <p className="cs-pull">{p.solution.vision}</p>
              <h3 className="mono">Why it was created</h3>

              <p className="cs-pull"><Text>{p.why}</Text></p>
<h3 className="mono">What sets it apart</h3>
              <dl className="cs-distinct">
                {p.solution.distinct.map((d) => <div key={d.title}><dt>{d.title}</dt><dd>{d.text}</dd></div>)}
              </dl>
<h3 className="mono">Core features</h3>
              <ol className="cs-features">
                {p.features.map((f) => <li key={f.title}><h4>{f.title}</h4><p>{f.text}</p></li>)}
              </ol>
        </Section>

        <Section {...head('process')}>
<h3 className="mono">How it works</h3>
              <ol className="cs-steps">{p.solution.how.map((t) => <li key={t}>{t}</li>)}</ol>
              <h3 className="mono">Research and ideation</h3>

              {p.research.known.map((t) => <p key={t} className="cs-p">{t}</p>)}
              <p className="cs-p"><Text>{p.research.supply}</Text></p>
              <h3 className="mono">Challenges and decisions</h3>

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

        <Section {...head('technology')}>
              <dl className="cs-stack">
                {p.stack.map((s) => <div key={s.role}><dt className="mono">{s.role}</dt><dd>{s.items}</dd></div>)}
              </dl>
        
              <h3 className="mono">Technical architecture</h3>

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

        <Section {...head('outcomes')}>
              <Gallery project={p} />

              <h3 className="mono">What can be verified</h3>
              <ul className="cs-verified">{p.outcomes.verified.map((t) => <li key={t}>{t}</li>)}</ul>
              {p.outcomes.supply.map((t) => <p key={t} className="cs-p"><Text>{t}</Text></p>)}
              <h3 className="mono">What I learned</h3>
              <p className="cs-p"><Text>{p.learnings}</Text></p>
              <h3 className="mono">Code and links</h3>

              <ul className="cs-resources">
                {[...(p.live ? [{ label: 'Live demo', url: p.live }] : []), ...p.repos.map((r) => ({ label: `GitHub · ${r.label}`, url: r.url })), ...p.docs].map((l) => (
                  <li key={l.url}>
                    <a href={l.url} target="_blank" rel="noreferrer"><span>{l.label}</span><small className="mono">{l.url.replace('https://', '').replace('/blob/main', '')}</small><i aria-hidden="true">↗</i></a>
                  </li>
                ))}
              </ul>
        
        </Section>

        <nav className="cs-next" aria-label="Other case studies">
          <Link className="cs-next__big" to={`/projects/${next.slug}`} onClick={turn(next)} style={{ '--cv': nextColours.paper, '--cd': nextColours.deep } as CSSProperties}>
            <span className="mono">Next chapter · No. {two(numberOf(next))}</span>
            <span className="cs-next__name">{next.name}</span>
          </Link>
          <div className="cs-wrap cs-next__other">
            <Link to={`/projects/${previous.slug}`} onClick={turn(previous)}>Previous · {previous.name}</Link>
            <Link to="/" state={{ returnTo: p.slug }} onClick={close}>Back to Projects</Link>
          </div>
        </nav>
      </article>
    </div>
  );
}
