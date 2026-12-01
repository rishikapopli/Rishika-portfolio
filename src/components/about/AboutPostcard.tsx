import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ABOUT } from '../../data/about';
import { scrollToSection } from '../../hooks/scrollToSection';

/**
 * The postcard tucked behind the portrait. It holds a note to whoever is reading: pull it out
 * to read it, and "Write back" goes to the contact page.
 */
export default function AboutPostcard({ reduced }: { reduced: boolean }) {
  const c = ABOUT.postcard;
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const paper = useRef<HTMLDivElement>(null);
  const tucked = useRef<HTMLButtonElement>(null);

  // the dialog follows the state; it grows out of the card behind the portrait
  useLayoutEffect(() => {
    const d = dialog.current;
    if (!d || !open || d.open) return;
    d.showModal();
    const from = tucked.current?.getBoundingClientRect();
    if (reduced || !from || !paper.current) return;
    const to = paper.current.getBoundingClientRect();
    gsap.fromTo(
      paper.current,
      { x: from.left + from.width / 2 - (to.left + to.width / 2), y: from.top + from.height / 2 - (to.top + to.height / 2), scale: from.width / to.width, rotation: 8, autoAlpha: 0 },
      { x: 0, y: 0, scale: 1, rotation: -1, autoAlpha: 1, duration: 0.75, ease: 'power3.out' },
    );
  }, [open, reduced]);

  // the page behind holds still while the card is out
  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const was = html.style.overflow;
    html.style.overflow = 'hidden';
    return () => {
      html.style.overflow = was;
    };
  }, [open]);

  const putBack = () => {
    dialog.current?.close();
    setOpen(false);
    tucked.current?.focus({ preventScroll: true });
  };

  const writeBack = () => {
    dialog.current?.close();
    document.documentElement.style.overflow = '';
    setOpen(false);
    requestAnimationFrame(() => scrollToSection('contact'));
  };

  return (
    <>
      <button ref={tucked} type="button" className="ap-postcard__pull" data-layer="0.35" aria-haspopup="dialog" onClick={() => setOpen(true)}>
        <span className="ap-postcard__card">
          <span className="mono">{c.label}</span>
          <span className="ap-postcard__teaser">{c.teaser}</span>
          <span className="ap-stamp" aria-hidden="true">{c.stamp}</span>
        </span>
      </button>

      <dialog
        ref={dialog}
        className="ap-open ap-open--card"
        aria-labelledby="ap-letter-title"
        onCancel={(e) => {
          e.preventDefault(); // Escape
          putBack();
        }}
        onClose={(e) => !e.currentTarget.open && setOpen(false)}
        onClick={(e) => e.target === e.currentTarget && putBack()}
      >
        <div className="ap-letter" ref={paper}>
          <button type="button" className="ap-open__close" onClick={putBack} aria-label="Put the postcard back">×</button>
          <div className="ap-letter__note">
            <p className="mono">{c.label}</p>
            <p id="ap-letter-title" className="ap-letter__hello">{c.greeting}</p>
            <p className="ap-letter__body">{c.message}</p>
            <p className="ap-letter__sign">{c.signature}</p>
          </div>
          <div className="ap-letter__address">
            <span className="ap-stamp" aria-hidden="true">{c.stamp}</span>
            <dl>
              <dt className="mono">To</dt>
              <dd>{c.to}</dd>
              <dt className="mono">From</dt>
              <dd>{c.from}</dd>
            </dl>
            <button type="button" className="ap-letter__reply" onClick={writeBack}>{c.reply} <span aria-hidden="true">→</span></button>
          </div>
        </div>
      </dialog>
    </>
  );
}
