import type { Project } from '../../data/projects';

/**
 * HireFlow and CampusRide have no pictures in their repositories, so each gets a plate drawn
 * from how it actually works: the steps of one of its flows, set as a poster. Never a mock
 * screenshot, and labelled as drawn.
 */
export default function Plate({ project: p }: { project: Project }) {
  const flow = p.architecture.flows[0];
  const verbs: Record<string, string[]> = {
    hireflow: ['Ask', 'Screen', 'Book'],
    campusride: ['Offer', 'Find', 'Split'],
  };
  return (
    <div className={`pv-plate pv-plate--${p.slug}`} role="img" aria-label={`A drawn poster for ${p.name}: ${(verbs[p.slug] ?? []).join(', ')}`}>
      <span className="pv-plate__words" aria-hidden="true">
        {(verbs[p.slug] ?? [p.name]).map((v) => <b key={v}>{v}</b>)}
      </span>
      {flow && (
        <span className="pv-plate__flow" aria-hidden="true">
          <small>{flow.title}</small>
          {flow.steps.slice(0, 5).map((s, i) => <i key={s}><em>{i + 1}</em>{s}</i>)}
        </span>
      )}
    </div>
  );
}
