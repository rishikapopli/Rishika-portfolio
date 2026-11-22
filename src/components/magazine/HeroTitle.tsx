import type { ReactNode } from 'react';

function Line({ text, n }: { text: string; n: 1 | 2 }) {
  return (
    <span className={`masthead__line masthead__line--${n}`} aria-hidden="true">
      {[...text].map((ch, i) => (
        <span key={i} className="ltr" data-intro="letter" data-line={n}>
          {ch}
        </span>
      ))}
    </span>
  );
}

/** RISHIKA over POPLI. Children (botanicals) anchor to the masthead's own box. */
export default function HeroTitle({ children }: { children?: ReactNode }) {
  return (
    <div className="masthead-stage">
      <h1 className="masthead" aria-label="Rishika Popli">
        <Line text="RISHIKA" n={1} />
        <Line text="POPLI" n={2} />
      </h1>
      {children}
    </div>
  );
}
