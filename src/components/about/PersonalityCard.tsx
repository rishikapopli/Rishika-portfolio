import { useRef, useState } from 'react';
import { ABOUT } from '../../data/about';

/** "Rishika is someone who…" — four words; the chosen one is highlighted and explained. */
export default function PersonalityCard() {
  const [i, setI] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const { lead, words } = ABOUT.personality;

  const onKey = (e: React.KeyboardEvent, n: number) => {
    const next = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? (n + 1) % words.length : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? (n - 1 + words.length) % words.length : -1;
    if (next >= 0) {
      e.preventDefault();
      setI(next);
      refs.current[next]?.focus();
    }
  };

  return (
    <div className="ap-card" data-reveal>
      <p className="ap-card__lead">{lead}</p>
      <div className="ap-words" role="tablist" aria-label="Rishika is someone who">
        {words.map((w, n) => (
          <button
            key={w.k}
            ref={(el) => { refs.current[n] = el; }}
            type="button"
            role="tab"
            id={`pw-${n}`}
            aria-selected={n === i}
            aria-controls="pw-panel"
            tabIndex={n === i ? 0 : -1}
            className={n === i ? 'on' : ''}
            onClick={() => setI(n)}
            onKeyDown={(e) => onKey(e, n)}
          >
            <span>{w.k}</span>
          </button>
        ))}
      </div>
      <p className="ap-card__d" id="pw-panel" role="tabpanel" aria-labelledby={`pw-${i}`} key={i}>
        {words[i].d}
      </p>
    </div>
  );
}
