import type { ReactNode } from 'react';

/** one numbered chapter of a case study */
export default function Section({ id, number, title, children }: { id: string; number: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="cs-sec" aria-labelledby={`${id}-title`} data-chapter>
      <header className="cs-sec__head">
        <span className="mono">{number}</span>
        <h2 id={`${id}-title`} tabIndex={-1}>{title}</h2>
      </header>
      {children}
    </section>
  );
}
