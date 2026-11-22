import { useState } from 'react';
import { ABOUT } from '../../data/about';

/** Three numbered notes: click one and its personal detail unfolds beneath. */
export default function NumberedNotes() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="ap-notes" data-reveal>
      <div className="ap-notes__row">
        {ABOUT.notes.map((n, i) => (
          <button key={n.n} type="button" className={open === i ? 'on' : ''} aria-expanded={open === i} aria-controls={`note-${i}`} onClick={() => setOpen(open === i ? null : i)}>
            <b>{n.n}</b>
            <span>{n.h}</span>
            <i aria-hidden="true">{open === i ? '–' : '+'}</i>
          </button>
        ))}
      </div>
      <div className={`ap-notes__panel${open !== null ? ' open' : ''}`}>
        <div>
          {ABOUT.notes.map((n, i) => (
            <p key={n.n} id={`note-${i}`} hidden={open !== i} role="region">{n.text}</p>
          ))}
        </div>
      </div>
    </div>
  );
}
