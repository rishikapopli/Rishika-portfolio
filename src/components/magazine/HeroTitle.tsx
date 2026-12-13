import type { ReactNode } from 'react';

/**
 * Each letter has two layers: the outer `.ltr-s` belongs to the scroll transition,
 * the inner `.ltr` to the entrance and the hover ripple, so they never share a transform.
 */
function Line({ text, n, echo }: { text: string; n: 1 | 2; echo?: boolean }) {
  return (
    <span className={`masthead__line masthead__line--${n}`} aria-hidden="true">
      {[...text].map((ch, i) => (
        <span key={i} className="ltr-s" data-line={n}>
          <span className={`${echo ? 'ltr-e' : 'ltr'}${ch === 'K' || ch === 'A' ? ' ltr-fine' : ''}`} data-intro="letter" data-line={n} data-ch={ch}>
            {ch}
          </span>
        </span>
      ))}
    </span>
  );
}

/** RISHIKA over POPLI. Children (botanicals) anchor to the masthead's own box. */
export default function HeroTitle({ children }: { children?: ReactNode }) {
  return (
    <div className="masthead-stage">
      {/* a pale second impression behind the name: the source of its depth */}
      <div className="cv-echo" aria-hidden="true">
        <div className="cv-echo__par" data-depth="11">
          <Line text="RISHIKA" n={1} echo />
          <Line text="POPLI" n={2} echo />
        </div>
      </div>
      <h1 className="masthead" aria-label="Rishika Popli" data-cursor="shuffle">
        <Line text="RISHIKA" n={1} />
        <Line text="POPLI" n={2} />
      </h1>
      {children}
    </div>
  );
}
