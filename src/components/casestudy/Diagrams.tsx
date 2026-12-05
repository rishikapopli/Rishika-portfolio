import type { Flow, Tier } from '../../data/projects';

/** the system from the top down: each level, what lives there, and how it reaches the next */
export function Layers({ tiers, name }: { tiers: Tier[]; name: string }) {
  return (
    <figure className="cs-layers">
      <figcaption className="mono">Diagram · {name}, from the reader’s screen down</figcaption>
      <ol>
        {tiers.map((tier) => (
          <li key={tier.label}>
            <div className="cs-tier">
              <p className="mono">{tier.label}</p>
              <ul>
                {tier.nodes.map((n) => (
                  <li key={n.name}>
                    <strong>{n.name}</strong>
                    {n.detail && <span>{n.detail}</span>}
                  </li>
                ))}
              </ul>
            </div>
            {tier.via && <p className="cs-via mono"><i aria-hidden="true">↓</i> {tier.via}</p>}
          </li>
        ))}
      </ol>
    </figure>
  );
}

/** one path through the system, step by step */
export function Path({ flow }: { flow: Flow }) {
  return (
    <figure className="cs-path">
      <figcaption>{flow.title}</figcaption>
      <ol>
        {flow.steps.map((step, i) => (
          <li key={step}>
            <span className="mono">{i + 1}</span>
            {step}
          </li>
        ))}
      </ol>
      {flow.note && <p>{flow.note}</p>}
    </figure>
  );
}
