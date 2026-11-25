import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { CLOSING, CLUBS, EXCHANGE, HACKATHONS, PLACES, VOICES } from '../../data/beyond';
import Opening from './Opening';
import Life from './Life';
import PartOf from './PartOf';
import Voices from './Voices';
import Places from './Places';
import Closing from './Closing';
import Progress from './Progress';
import Panel, { Facts } from './Panel';
import Shot from './Shot';
import type { OpenPanel, PanelKind } from './types';
import '../../styles/beyond.css';

gsap.registerPlugin(ScrollTrigger);

/** Chapter 04 of the continuous scroll: five experiences and a close, about seven viewport heights. */
export default function BeyondSection() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [panel, setPanel] = useState<{ kind: PanelKind; id: string } | null>(null);
  const opener = useRef<HTMLElement | null>(null);

  const open: OpenPanel = useCallback((kind, id) => {
    opener.current = document.activeElement as HTMLElement | null;
    setPanel({ kind, id });
  }, []);
  const close = useCallback(() => {
    setPanel(null);
    opener.current?.focus?.({ preventScroll: true });
  }, []);
  const go = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  }, [reduced]);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el || reduced) return;
    const ctx = gsap.context(() => {
      // 01: the title parts and the photograph grows between the halves
      gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '.bd-code', start: 'top top', end: 'bottom bottom', scrub: 0.6 } })
        .to('.bd-code__w1', { xPercent: -9 }, 0)
        .to('.bd-code__w2', { xPercent: 9 }, 0)
        .to('.bd-code__photo', { scale: 1.28, yPercent: -4 }, 0)
        .to('.bd-code__index', { opacity: 0.35 }, 0.7);
      // headings rise from their masks
      gsap.utils.toArray<HTMLElement>('.bd-h > span').forEach((h) => {
        gsap.from(h, { yPercent: 105, duration: 1.1, ease: 'power4.out', scrollTrigger: { trigger: h, start: 'top 88%' } });
      });
      gsap.utils.toArray<HTMLElement>('.bd-head__meta').forEach((m) => {
        gsap.from(m, { opacity: 0, y: 12, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: m, start: 'top 90%' } });
      });
      ScrollTrigger.batch('[data-rv]', {
        start: 'top 92%',
        onEnter: (b) => gsap.fromTo(b, { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.9, stagger: 0.08, ease: 'power3.out', overwrite: true }),
      });
      // 04: the dark band rises over the page
      gsap.fromTo('.bd-voices__bg', { clipPath: 'inset(14% 5% 0% 5%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: '.bd-voices', start: 'top 95%', end: 'top 35%', scrub: 0.5 } });
      // the close: a line that draws
      gsap.from('.bd-close__rule', { scaleX: 0, transformOrigin: 'left', duration: 1.4, ease: 'power3.inOut', scrollTrigger: { trigger: '.bd-close', start: 'top 80%' } });
    }, el);
    return () => ctx.revert();
  }, [reduced]);

  const idx = (list: { id: string }[]) => (panel ? list.findIndex((x) => x.id === panel.id) : -1);
  const step = <T extends { id: string }>(list: T[], d: number, kind: PanelKind) => {
    const i = idx(list);
    setPanel({ kind, id: list[(i + d + list.length) % list.length].id });
  };

  let content: React.ReactNode = null;
  let eyebrow = '', title = '', count: string | undefined, prev: (() => void) | undefined, nextFn: (() => void) | undefined;
  if (panel?.kind === 'hack') {
    const h = HACKATHONS.find((x) => x.id === panel.id)!; const n = idx(HACKATHONS);
    eyebrow = 'Hackathon / achievement'; title = h.event; count = `${n + 1} / ${HACKATHONS.length}`;
    prev = () => step(HACKATHONS, -1, 'hack'); nextFn = () => step(HACKATHONS, 1, 'hack');
    content = (<><Facts items={[['Organiser', h.organiser], ['Year', h.year], ['Role', h.role], ['Project', h.project], ['Team contribution', h.contribution], ['Outcome', h.outcome], ['Link', h.link]]} /><Shot photo={h.photo} className="bd-panel__shot" /></>);
  } else if (panel?.kind === 'club') {
    const c = CLUBS.find((x) => x.id === panel.id)!; const n = idx(CLUBS);
    eyebrow = `Club · ${c.domain}`; title = c.name; count = `${n + 1} / ${CLUBS.length}`;
    prev = () => step(CLUBS, -1, 'club'); nextFn = () => step(CLUBS, 1, 'club');
    content = (<><Facts items={[['Role', c.role], ['Years', c.year], ['Activities', c.activities], ['Events', c.events], ['Contributions', c.contributions]]} /><blockquote className="bd-panel__quote">{c.reflection}</blockquote><div className="bd-panel__photos">{c.photos.map((p, i) => <Shot key={i} photo={p} className="bd-panel__shot" />)}</div></>);
  } else if (panel?.kind === 'voice') {
    const v = VOICES.find((x) => x.id === panel.id)!; const n = idx(VOICES);
    eyebrow = v.kind; title = v.event; count = `${n + 1} / ${VOICES.length}`;
    prev = () => step(VOICES, -1, 'voice'); nextFn = () => step(VOICES, 1, 'voice');
    content = (<><Facts items={[['Year', v.year], ['Role', v.role], ['Details', v.detail], ['Outcome', v.outcome], ['What I took from it', v.note]]} /></>);
  } else if (panel?.kind === 'exchange') {
    eyebrow = 'Cultural exchange'; title = EXCHANGE.programme;
    content = (<><div className="bd-panel__photos">{EXCHANGE.photos.map((p, i) => <Shot key={i} photo={p} className="bd-panel__shot" />)}</div><Facts items={[['Host', EXCHANGE.host], ['Location', EXCHANGE.place], ['Dates', EXCHANGE.dates], ['International exposure', EXCHANGE.exposure], ['Cross-cultural interactions', EXCHANGE.cross], ['Collaborative learning', EXCHANGE.collab]]} /><blockquote className="bd-panel__quote">{EXCHANGE.reflection}</blockquote></>);
  } else if (panel?.kind === 'place') {
    const p = PLACES.find((x) => x.id === panel.id)!; const n = idx(PLACES);
    eyebrow = `${p.country} · ${p.date}`; title = p.name; count = `${n + 1} / ${PLACES.length}`;
    prev = () => step(PLACES, -1, 'place'); nextFn = () => step(PLACES, 1, 'place');
    content = (<><Shot photo={p.photo} className="bd-panel__shot bd-panel__shot--big" /><p className="mono bd-ph">{p.note}</p><blockquote className="bd-panel__quote">{p.story}</blockquote></>);
  }

  return (
    <section id="beyond" ref={root} className="bd" aria-label="Beyond">
      <Progress reduced={reduced} />
      <Opening go={go} />
      <Life />
      <PartOf open={open} />
      <Voices open={open} />
      <Places open={open} />
      <Closing next={() => go(CLOSING.nextId)} />
      <Panel open={!!panel} onClose={close} eyebrow={eyebrow} title={title} count={count} onPrev={prev} onNext={nextFn}>{content}</Panel>
    </section>
  );
}
