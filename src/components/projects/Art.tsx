import type { Project } from '../../data/projects';

/** HireFlow has no screenshots in its repository: its three workflows, set as a plate */
function Workflow() {
  const steps = [['Ask', 'Candidate FAQ'], ['Screen', 'Résumé against role'], ['Book', 'Interview slot']];
  return (
    <ol className="pj-art pj-art--workflow">
      {steps.map(([verb, what], i) => (
        <li key={verb}>
          <span className="mono">0{i + 1}</span>
          <strong>{verb}</strong>
          <span className="mono">{what}</span>
        </li>
      ))}
    </ol>
  );
}

/** CampusRide has none either: one shared route across an abstract street grid */
function Route() {
  return (
    <svg className="pj-art pj-art--route" viewBox="0 0 800 450" preserveAspectRatio="xMidYMid meet" role="img" aria-label="A drawn route with three pickup points ending at a campus">
      <path className="pj-art__grid" d={Array.from({ length: 17 }, (_, i) => `M${i * 50} 0V450`).join('') + Array.from({ length: 10 }, (_, i) => `M0 ${i * 50}H800`).join('')} />
      <path className="pj-art__way" pathLength={1} d="M100 350H250V250H400V150H550V100H700" />
      {[[100, 350], [250, 250], [400, 150]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="11" />)}
      <rect x="680" y="80" width="40" height="40" />
      <text x="100" y="392" textAnchor="middle">pickup</text>
      <text x="700" y="156" textAnchor="middle">campus</text>
    </svg>
  );
}

export default function Art({ kind }: { kind: NonNullable<Project['art']> }) {
  return kind === 'workflow' ? <Workflow /> : <Route />;
}
