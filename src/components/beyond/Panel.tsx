import { useEffect, useRef, type ReactNode } from 'react';

/** A focused detail panel (native <dialog>: focus trap, Esc and backdrop close, restores focus). */
export default function Panel({
  open, onClose, eyebrow, title, children, onPrev, onNext, count,
}: {
  open: boolean; onClose: () => void; eyebrow: string; title: string; children: ReactNode;
  onPrev?: () => void; onNext?: () => void; count?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      document.documentElement.classList.add('bd-lock');
    } else if (!open && d.open) {
      d.close();
    }
  }, [open]);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    const h = () => { document.documentElement.classList.remove('bd-lock'); closeRef.current(); };
    d.addEventListener('close', h);
    return () => { d.removeEventListener('close', h); document.documentElement.classList.remove('bd-lock'); };
  }, []);

  return (
    <dialog
      ref={ref}
      className="bd-panel"
      aria-labelledby="bd-panel-title"
      onClick={(e) => { if (e.target === ref.current) ref.current?.close(); }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight' && onNext) onNext();
        if (e.key === 'ArrowLeft' && onPrev) onPrev();
      }}
    >
      <div className="bd-panel__in">
        <div className="bd-panel__bar">
          <span className="mono">{eyebrow}</span>
          <div className="bd-panel__ctl">
            {onPrev && <button type="button" className="mono bd-btn" onClick={onPrev} aria-label="Previous">←</button>}
            {count && <span className="mono bd-panel__count">{count}</span>}
            {onNext && <button type="button" className="mono bd-btn" onClick={onNext} aria-label="Next">→</button>}
            <button type="button" className="mono bd-btn" onClick={() => ref.current?.close()} aria-label="Close panel">Close ✕</button>
          </div>
        </div>
        <h3 id="bd-panel-title" className="bd-panel__title">{title}</h3>
        {open && children}
      </div>
    </dialog>
  );
}

export function Facts({ items }: { items: [string, string][] }) {
  return (
    <dl className="bd-facts">
      {items.map(([k, v]) => (
        <div key={k}><dt className="mono">{k}</dt><dd>{v}</dd></div>
      ))}
    </dl>
  );
}
