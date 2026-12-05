import type { ReactNode } from 'react';

/** one part of the story: its number and name set large to the side, the telling beside it */
export default function Section({ id, number, title, lead, children }: { id: string; number: string; title: string; lead: string; children: ReactNode }) {
  return (
    <section id={id} className="cs-sec" aria-labelledby={`${id}-title`} data-chapter>
      <div className="cs-wrap cs-sec__grid">
        <header className="cs-sec__head">
          <span className="cs-sec__number" aria-hidden="true">{number}</span>
          <h2 id={`${id}-title`} tabIndex={-1}>{title}</h2>
          <p>{lead}</p>
        </header>
        <div className="cs-sec__body">{children}</div>
      </div>
    </section>
  );
}
