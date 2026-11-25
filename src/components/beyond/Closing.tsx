import { CLOSING } from '../../data/beyond';

/** The close: one statement, a line that draws as you arrive, and the way on to the next chapter. */
export default function Closing({ next }: { next: () => void }) {
  return (
    <section className="bd-close" aria-label="Closing">
      <div className="bd-wrap">
        <span className="bd-close__rule" aria-hidden="true" />
        <p className="mono bd-head__meta">Beyond · closing note</p>
        <p className="bd-close__statement bd-ph">{CLOSING.statement}</p>
        <button type="button" className="mono bd-close__next" onClick={next}>Continue to {CLOSING.next} <span aria-hidden="true">↓</span></button>
      </div>
    </section>
  );
}
