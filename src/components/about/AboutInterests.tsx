import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import InterestArt from './InterestArt';
import { ABOUT } from '../../data/about';

const two = (n: number) => String(n).padStart(2, '0');

/** The little things: six small objects, each of which opens into a note. */
export default function AboutInterests({ reduced }: { reduced: boolean }) {
  const list = ABOUT.interests;
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const paper = useRef<HTMLDivElement>(null);
  /** where the note grows out of: the object that was chosen */
  const origin = useRef<DOMRect | null>(null);
  const objects = useRef<(HTMLButtonElement | null)[]>([]);
  /** the note last read, so focus can go back to its object */
  const last = useRef(0);
  if (open !== null) last.current = open;
  const shown = open !== null;
  const item = list[open ?? last.current];

  const show = (i: number, from: HTMLElement) => {
    origin.current = from.getBoundingClientRect();
    setOpen(i);
  };
  const turn = (by: number) => setOpen((i) => (i === null ? i : (i + by + list.length) % list.length));
  const close = () => setOpen(null);

  // the dialog follows the state (never the other way round, which can lag behind a quick tap)
  useLayoutEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (!shown) {
      if (d.open) {
        d.close();
        objects.current[last.current]?.focus({ preventScroll: true });
      }
      return;
    }
    if (d.open) return;
    d.showModal();
    const from = origin.current;
    if (reduced || !from || !paper.current) return;
    const to = paper.current.getBoundingClientRect();
    gsap.fromTo(
      paper.current,
      { x: from.left + from.width / 2 - (to.left + to.width / 2), y: from.top + from.height / 2 - (to.top + to.height / 2), scale: 0.22, rotation: -9, autoAlpha: 0 },
      { x: 0, y: 0, scale: 1, rotation: 0, autoAlpha: 1, duration: 0.7, ease: 'power3.out', clearProps: 'all' },
    );
  }, [shown, reduced]);

  // turning to the next note slides its contents in
  const previous = useRef<number | null>(null);
  useLayoutEffect(() => {
    if (!reduced && previous.current !== null && open !== null && paper.current) {
      gsap.fromTo(paper.current.querySelectorAll('[data-turnin]'), { autoAlpha: 0, x: 16 }, { autoAlpha: 1, x: 0, duration: 0.45, stagger: 0.05, ease: 'power2.out', clearProps: 'all' });
    }
    previous.current = open;
  }, [open, reduced]);

  // the page behind holds still while a note is open
  useEffect(() => {
    if (!shown) return;
    const html = document.documentElement;
    const was = html.style.overflow;
    html.style.overflow = 'hidden';
    return () => {
      html.style.overflow = was;
    };
  }, [shown]);

  return (
    <div className="ap-things">
      <p className="ap-things__lead">
        <span data-write="0.9">{ABOUT.notes.interests}</span>
        <small className="mono" data-rise="1.4">open one</small>
      </p>
      <ul>
        {list.map((t, i) => (
          <li key={t.id} data-thing>
            <button
              type="button"
              ref={(el) => { objects.current[i] = el; }}
              className={`ap-thing ap-thing--${t.id}`}
              onClick={(e) => show(i, e.currentTarget)}
              aria-haspopup="dialog"
            >
              <span className="ap-thing__object"><span><InterestArt id={t.id} /></span></span>
              <span className="ap-thing__name">{t.title}</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        className="ap-open"
        aria-labelledby="ap-open-title"
        onCancel={(ev) => {
          ev.preventDefault(); // Escape
          close();
        }}
        // closed by the browser itself; a late event from an earlier close is ignored
        onClose={(ev) => !ev.currentTarget.open && close()}
        onClick={(e) => e.target === e.currentTarget && close()}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') turn(1);
          if (e.key === 'ArrowLeft') turn(-1);
        }}
      >
        <div className="ap-open__paper" ref={paper}>
          <span className="ap-open__tape" aria-hidden="true" />
          <button type="button" className="ap-open__close" onClick={close} aria-label="Close this note">×</button>
          <span className={`ap-open__art ap-thing--${item.id}`} data-turnin>
            <span className="ap-thing__object"><span><InterestArt id={item.id} /></span></span>
          </span>
          <div className="ap-open__text">
            <p className="mono" data-turnin>Little thing {two((open ?? 0) + 1)} / {two(list.length)}</p>
            <h3 id="ap-open-title" data-turnin>{item.title}</h3>
            <ul data-turnin>
              {item.topics.map((x) => <li key={x}>{x}</li>)}
            </ul>
            {item.line && <p className="ap-open__line" data-turnin>{item.line}</p>}
          </div>
          <div className="ap-open__turn">
            <button type="button" onClick={() => turn(-1)}>← Previous</button>
            <button type="button" onClick={() => turn(1)}>Next →</button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
