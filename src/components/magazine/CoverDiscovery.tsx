import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'framer-motion';
import { BOTANICALS, COLLAGE, COVER_NOTES } from '../../data/magazine';
import { scrollToSection } from '../../hooks/scrollToSection';

export type NoteId = keyof typeof COVER_NOTES;
export type OpenNote = (id: NoteId, opener: HTMLElement, rotate: number) => void;
export interface Found {
  id: NoteId;
  opener: HTMLElement;
  rotate: number;
}

/**
 * An object picked up off the cover: it grows from where it lay into the middle of
 * the page, and turns over to show the note on its back. A native modal dialog, so
 * focus stays inside and Escape puts it back.
 */
export default function CoverDiscovery({ found, onClosed }: { found: Found; onClosed: () => void }) {
  const reduce = useReducedMotion();
  const dialog = useRef<HTMLDialogElement>(null);
  const next = useRef<string | null>(null);
  const done = useRef(false);
  const photo = COLLAGE.find((p) => p.id === found.id);
  const flower = BOTANICALS.find((b) => b.id === found.id);
  const note = COVER_NOTES[found.id];
  const [shown, setShown] = useState(true);
  const [turned, setTurned] = useState(!photo); // a flower goes straight to its note

  // measured once, as the object is picked up
  const [from] = useState(() => {
    const box = found.opener.getBoundingClientRect();
    const ratio = photo ? photo.ratio : 1;
    const width = Math.min(440, window.innerWidth - 44, Math.max(250, (window.innerHeight - 240) * Math.max(ratio, 0.72)));
    return {
      width,
      x: box.left + box.width / 2 - window.innerWidth / 2,
      y: box.top + box.height / 2 - window.innerHeight / 2,
      scale: Math.max(0.15, found.opener.offsetWidth / width),
      rotate: found.rotate,
    };
  });

  const finish = useCallback(() => {
    if (done.current) return;
    done.current = true;
    dialog.current?.close();
    document.documentElement.style.overflow = '';
    if (next.current) scrollToSection(next.current);
    else found.opener.focus({ preventScroll: true });
    onClosed();
  }, [found.opener, onClosed]);

  useEffect(() => {
    const d = dialog.current;
    if (d && !d.open) d.showModal();
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, []);

  // if frames are throttled and the exit never reports back, still close
  useEffect(() => {
    if (shown) return;
    const t = window.setTimeout(finish, 800);
    return () => window.clearTimeout(t);
  }, [shown, finish]);

  const close = () => setShown(false);
  const spring = reduce ? { duration: 0 } : { type: 'spring' as const, stiffness: 150, damping: 21 };
  const away = reduce
    ? { opacity: 0 }
    : { x: from.x, y: from.y, scale: from.scale, rotate: from.rotate, opacity: 0.4 };

  return (
    <dialog
      ref={dialog}
      className="cvd"
      aria-label={note.title}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
    >
      <m.div className="cvd__veil" aria-hidden="true" initial={{ opacity: 0 }} animate={{ opacity: shown ? 1 : 0 }} onClick={close} />
      <AnimatePresence onExitComplete={finish}>
        {shown && (
          <m.div
            key="card"
            className="cvd__stage"
            style={{ width: from.width }}
            initial={away}
            animate={{ x: 0, y: 0, scale: 1, rotate: -1.5, opacity: 1 }}
            exit={away}
            transition={spring}
          >
            <m.div className="cvd__card" initial={false} animate={{ rotateY: turned ? 180 : 0 }} transition={reduce ? { duration: 0 } : { duration: 0.75, ease: [0.3, 0.7, 0.2, 1] }}>
              <figure className="cvd__face cvd__face--front" aria-hidden={turned} inert={turned}>
                {photo && <img src={photo.src} alt={photo.alt} style={{ aspectRatio: photo.ratio }} />}
                {flower && !photo && <img className="cvd__flower" src={flower.src} alt="A pressed purple flower" />}
                <figcaption>{note.title}</figcaption>
              </figure>
              <div className="cvd__face cvd__face--back" aria-hidden={!turned} inert={!turned}>
                {flower && <img className="cvd__sprig" src={flower.src} alt="" aria-hidden="true" />}
                {!note.soon && <p className="cvd__title">{note.title}</p>}
                <p className="cvd__text">{note.text}</p>
                {note.cta && (
                  <button
                    type="button"
                    className="cvd__go"
                    onClick={() => {
                      next.current = note.cta!.section;
                      close();
                    }}
                  >
                    {note.cta.label} <span aria-hidden="true">↓</span>
                  </button>
                )}
              </div>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
      <m.div className="cvd__bar" initial={{ opacity: 0 }} animate={{ opacity: shown ? 1 : 0 }} transition={{ delay: shown && !reduce ? 0.25 : 0 }}>
        {photo && (
          <button type="button" className="cvd__btn" onClick={() => setTurned((t) => !t)}>
            {turned ? 'Show the photograph' : 'Turn it over'}
          </button>
        )}
        <button type="button" className="cvd__btn" onClick={close}>Put it back</button>
      </m.div>
    </dialog>
  );
}
