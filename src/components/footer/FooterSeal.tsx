import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

/**
 * The round seal for the last page: a ring of lettering, a dashed circle and a pressed pink flower.
 * Drawn as vector, so it stays crisp at any size and takes the footer's own background.
 */
function SealArt({ className }: { className?: string }) {
  const r = 74;
  const a = (deg: number) => [100 + r * Math.cos((deg * Math.PI) / 180), 100 + r * Math.sin((deg * Math.PI) / 180)];
  const [sx, sy] = a(135);
  const [ex, ey] = a(315);
  const path = `M ${sx} ${sy} A ${r} ${r} 0 1 1 ${ex} ${ey} A ${r} ${r} 0 1 1 ${sx} ${sy}`;
  return (
    <svg className={className} viewBox="0 0 200 200" aria-hidden="true">
      <defs><path id={`ring-${className}`} d={path} /></defs>
      <circle cx="100" cy="100" r="96" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="100" cy="100" r="88" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.85" />
      <text className="ft__seal-text" fill="currentColor">
        <textPath href={`#ring-${className}`} textLength="452" lengthAdjust="spacing">BUILDING THINGS · RISHIKA POPLI · COMPUTER SCIENCE ·</textPath>
      </text>
      <circle cx="100" cy="100" r="50" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3.5 3.5" />
      <g stroke="#1b1a1e" strokeWidth="1.8" strokeLinejoin="round">
        {[0, 72, 144, 216, 288].map((d) => (
          <ellipse key={d} cx="100" cy="82" rx="15" ry="19" fill="#E9B8C9" transform={`rotate(${d} 100 100)`} />
        ))}
        <circle cx="100" cy="100" r="6.5" fill="#F2D55C" />
      </g>
    </svg>
  );
}

/** The small seal in the footer. Press it and it comes forward, large, over a dimmed page. */
export default function FooterSeal() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const close = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    close.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
      if (e.key === 'Tab') { e.preventDefault(); close.current?.focus(); } // the one control keeps focus
    };
    window.addEventListener('keydown', onKey);
    const back = trigger.current;
    return () => { window.removeEventListener('keydown', onKey); back?.focus({ preventScroll: true }); };
  }, [open]);

  return (
    <>
      <button ref={trigger} type="button" className="ft__seal-btn" aria-haspopup="dialog" aria-label="Look closer at the seal" onClick={() => setOpen(true)}>
        <SealArt className="ft__seal" />
      </button>
      {open && createPortal(
        <div className="seal-zoom" role="dialog" aria-modal="true" aria-label="Seal: Building things, Rishika Popli, Computer science" onClick={() => setOpen(false)}>
          <SealArt className="seal-zoom__art" />
          <button ref={close} type="button" className="seal-zoom__close mono" onClick={() => setOpen(false)}>Close ×</button>
        </div>,
        document.body,
      )}
    </>
  );
}
