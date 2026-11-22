import type { Project } from '../../data/projects';

const isPlaceholder = (s: string) => /^\[.*\]$/.test(s.trim()) || s.includes('[');

const Val = ({ children, className = '' }: { children: string; className?: string }) => (
  <span className={`${className} ${isPlaceholder(children) ? 'is-todo' : ''}`}>{children}</span>
);

/** The detailed preview of one project. Typography and rules only: no screenshots or placeholders. */
export default function ProjectPreview({ project: p, index, onStep }: { project: Project; index: number; onStep?: (d: -1 | 1) => void }) {
  return (
    <article className="pj-prev" key={p.slug} aria-live="polite">
      <span className="pj-prev__ghost" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
      <p className="mono pj-prev__meta">
        <span>Dossier N°{String(index + 1).padStart(2, '0')}</span>
        <span>{p.category}</span>
        <span>{p.year}</span>
      </p>
      <h3 className="pj-prev__name">{p.name}</h3>
      <p className="pj-prev__desc"><Val>{p.description}</Val></p>

      <dl className="pj-prev__facts">
        <div>
          <dt className="mono">Stack</dt>
          <dd className="pj-prev__stack">{p.stack.map((s) => <Val key={s} className="pj-tag">{s}</Val>)}</dd>
        </div>
        <div>
          <dt className="mono">Role</dt>
          <dd><Val>{p.role}</Val></dd>
        </div>
        <div>
          <dt className="mono">Technical highlight</dt>
          <dd><Val>{p.highlight}</Val></dd>
        </div>
      </dl>

      <div className="pj-prev__foot">
        {p.caseStudy ? (
          <a className="pj-open mono" href={p.caseStudy}>Open case study <span aria-hidden="true">→</span></a>
        ) : (
          <span className="pj-open pj-open--soon mono" aria-disabled="true">Open case study <span aria-hidden="true">→</span><em>to be added</em></span>
        )}
        {onStep && (
          <span className="pj-step">
            <button type="button" aria-label="Previous project" onClick={() => onStep(-1)}>←</button>
            <button type="button" aria-label="Next project" onClick={() => onStep(1)}>→</button>
          </span>
        )}
      </div>
    </article>
  );
}
