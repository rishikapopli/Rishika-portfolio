import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import type { ChapterId } from '../../data/beyond';
import StudyBody, { titleOf, toneOf } from './Studies';

const insetFor = (r: DOMRect) =>
  `inset(${Math.max(0, r.top)}px ${Math.max(0, window.innerWidth - r.right)}px ${Math.max(0, window.innerHeight - r.bottom)}px ${Math.max(0, r.left)}px round 20px)`;

/**
 * A full-screen case study. It grows out of the card that was opened and folds back into it.
 * Inside: layered colour sheets reveal the hero, the hero images drift as it scrolls,
 * and every block of text settles into place as it is reached.
 */
export default function CaseStudy({ id, from, reduced, onNavigate, onClose }: {
  id: ChapterId; from: DOMRect | null; reduced: boolean; onNavigate: (id: ChapterId) => void; onClose: () => void;
}) {
  const root = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const back = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const closing = useRef(false);

  // grow out of the card
  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    if (reduced || !from) { setOpen(true); return; }
    gsap.fromTo(el, { clipPath: insetFor(from) }, { clipPath: 'inset(0px 0px 0px 0px round 0px)', duration: 0.95, ease: 'power3.inOut', onStart: () => setOpen(true), clearProps: 'clipPath' });
    return () => { gsap.killTweensOf(el); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // fold back into the card (scrolling it into view first when the next story's card is elsewhere on the page)
  const close = () => {
    const el = root.current;
    if (!el || closing.current) return;
    closing.current = true;
    const card = document.querySelector<HTMLElement>(`[data-card="${id}"]`);
    if (reduced || !card) { onClose(); return; }
    card.scrollIntoView({ block: 'center', behavior: 'instant' as ScrollBehavior });
    const r = card.getBoundingClientRect();
    setOpen(false);
    gsap.fromTo(el, { clipPath: 'inset(0px 0px 0px 0px round 0px)' }, { clipPath: insetFor(r), duration: 0.8, ease: 'power3.inOut', onComplete: onClose });
  };

  // each new story starts at the top, and the open state replays its reveals
  useEffect(() => {
    scroller.current?.scrollTo({ top: 0 });
    if (reduced) return;
    setOpen(false);
    const t = requestAnimationFrame(() => requestAnimationFrame(() => setOpen(true)));
    return () => cancelAnimationFrame(t);
  }, [id]); // eslint-disable-line react-hooks/exhaustive-deps

  // the page behind stays still; focus moves in and is returned on close
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    document.documentElement.classList.add('bd-lock');
    back.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.preventDefault(); close(); return; }
      if (e.key !== 'Tab' || !root.current) return;
      const f = [...root.current.querySelectorAll<HTMLElement>('button, a[href], [tabindex]:not([tabindex="-1"])')].filter((x) => !x.hasAttribute('disabled'));
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.documentElement.classList.remove('bd-lock');
      before?.focus?.({ preventScroll: true });
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // reading progress, subtle parallax on the hero images, and text that settles in as it is reached
  useEffect(() => {
    const sc = scroller.current;
    if (!sc) return;
    let raf = 0;
    const frame = () => {
      raf = 0;
      const y = sc.scrollTop;
      const max = sc.scrollHeight - sc.clientHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      if (reduced) return;
      sc.querySelectorAll<HTMLElement>('[data-hpar]').forEach((n) => { n.style.translate = `0 ${y * 0.16}px`; });
      sc.querySelectorAll<HTMLElement>('[data-hpar2]').forEach((n) => { n.style.translate = `0 ${y * -0.08}px`; });
      // pictures drift against their frames, by how far the frame is from the middle of the screen
      sc.querySelectorAll<HTMLElement>('[data-pf]').forEach((f) => {
        const k = parseFloat(f.dataset.pf || '0.08');
        if (f.dataset.pfw) {
          // a certificate stays whole: the frame itself floats a little
          const r = (f.parentElement as HTMLElement).getBoundingClientRect();
          f.style.translate = `0 ${(r.top + r.height / 2 - window.innerHeight / 2) * -k}px`;
          return;
        }
        const img = f.querySelector('img');
        if (!img) return;
        const r = f.getBoundingClientRect();
        img.style.translate = `0 ${(r.top + r.height / 2 - window.innerHeight / 2) * -k}px`;
      });
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(frame); };
    sc.addEventListener('scroll', onScroll, { passive: true });
    frame();

    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { root: sc, rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    const watch = () => sc.querySelectorAll('[data-r]:not(.is-in)').forEach((n) => io.observe(n));
    watch();
    const mo = new MutationObserver(watch);
    mo.observe(sc, { childList: true, subtree: true });
    return () => { sc.removeEventListener('scroll', onScroll); io.disconnect(); mo.disconnect(); if (raf) cancelAnimationFrame(raf); };
  }, [id, reduced]);

  return createPortal(
    <div ref={root} className={`bd-study bd-tone-${toneOf(id)}${open ? ' is-open' : ''}${reduced ? ' is-still' : ''}`} role="dialog" aria-modal="true" aria-labelledby="bd-study-title">
      <span className="bd-study__progress" aria-hidden="true"><span ref={bar} /></span>
      <div className="bd-study__bar">
        <button ref={back} type="button" className="bd-study__back mono" onClick={close}><i aria-hidden="true" />Back to the three chapters</button>
        <span className="mono bd-study__crumb">{titleOf(id)}</span>
        <button type="button" className="bd-study__x mono" onClick={close} aria-label="Close the story">Close ✕</button>
      </div>
      <div ref={scroller} className="bd-study__scroll" data-lenis-prevent>
        <div className="bd-study__sheets" aria-hidden="true"><i /><i /><i /></div>
        <StudyBody key={id} id={id} go={onNavigate} />
      </div>
    </div>,
    document.body,
  );
}
