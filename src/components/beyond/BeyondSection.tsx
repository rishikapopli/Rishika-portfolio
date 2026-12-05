import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { COMMUNITIES, EXCHANGE, HACKATHONS, VOICES, type Tone } from '../../data/beyond';
import Opening from './Opening';
import Diaries from './Diaries';
import Communities from './Communities';
import Speaking from './Speaking';
import Cultures from './Cultures';
import Progress from './Progress';
import Panel, { Facts } from './Panel';
import Shot from './Shot';
import T from './Text';
import type { OpenPanel, PanelKind } from './types';
import '../../styles/beyond.css';

gsap.registerPlugin(ScrollTrigger);

/** Chapter 04 of the continuous scroll: "Beyond", a five-feature magazine in flat colour blocks. */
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
    opener.current = null;
  }, []);
  const go = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  }, [reduced]);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el || reduced) return;
    const ctx = gsap.context(() => {
      const through = (trigger: string) => ({ trigger, start: 'top bottom', end: 'bottom top', scrub: 0.6 });

      // text is moved on whole pixels (force3D off) so it stays sharp
      const flat = { force3D: false };

      // 01: leaving the cover, the four quarters drift further apart
      gsap.to('.bd-open .bd-q', { ...flat, x: (k: number) => (k % 2 ? 12 : -12), y: (k: number) => (k < 2 ? -12 : 12), ease: 'none', scrollTrigger: { trigger: '.bd-open', start: 'top top', end: 'bottom top', scrub: 0.5 } });

      // headlines rise from their masks
      gsap.utils.toArray<HTMLElement>('.bd-h').forEach((h) => {
        gsap.from(h.querySelectorAll('[data-ln]'), { ...flat, yPercent: 112, duration: 1, stagger: 0.1, ease: 'power4.out', clearProps: 'transform', scrollTrigger: { trigger: h, start: 'top 85%' } });
      });
      // blocks are uncovered with a hard edge, never faded
      gsap.utils.toArray<HTMLElement>('[data-rv]').forEach((n) => {
        gsap.fromTo(n, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, ease: 'power3.inOut', clearProps: 'clipPath', scrollTrigger: { trigger: n, start: 'top 90%' } });
      });

      // 04: the voice builds, letter by letter
      gsap.from('[data-letter]', { ...flat, yPercent: 104, stagger: 0.07, ease: 'none', scrollTrigger: { trigger: '.bd-say__head', start: 'top 95%', end: 'top 45%', scrub: 0.4 } });

      // 05: the signature transition, a round window widening to the full page (scrubbed, never pinned)
      gsap.fromTo('.bd-window__view', { clipPath: 'circle(16% at 50% 50%)' }, { clipPath: 'circle(75% at 50% 50%)', ease: 'none', scrollTrigger: { trigger: '.bd-window', start: 'top 85%', end: 'top 22%', scrub: 0.5 } });
    }, el);
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => ctx.revert();
  }, [reduced]);

  let content: React.ReactNode = null;
  let eyebrow = '', title = '', count: string | undefined, prev: (() => void) | undefined, next: (() => void) | undefined;
  let tone: Tone = 'cobalt';
  // previous / next within a list
  const paging = <X extends { id: string }>(list: X[], kind: PanelKind) => {
    const n = list.findIndex((x) => x.id === panel!.id);
    count = `${n + 1} / ${list.length}`;
    prev = () => setPanel({ kind, id: list[(n - 1 + list.length) % list.length].id });
    next = () => setPanel({ kind, id: list[(n + 1) % list.length].id });
    return list[n];
  };

  if (panel?.kind === 'hack') {
    const h = paging(HACKATHONS, 'hack');
    eyebrow = 'The Hackathon Diaries'; title = h.event;
    content = (<>
      <p className="bd-panel__lede"><T>{h.project}</T></p>
      <Facts items={[['Organiser', h.organiser], ['Year', h.year], ['My role', h.role], ['Team', h.team], ['My contribution', h.contribution], ...(h.outcome ? [['Outcome', h.outcome] as [string, string]] : []), ['Link', h.link]]} />
      <blockquote className="bd-panel__quote"><T>{h.moment}</T></blockquote>
      {h.certificate && (
        <figure className="bd-panel__cert">
          <img src={h.certificate.src} alt={h.certificate.alt} width={1600} height={1131} />
          <a className="mono" href={h.certificate.src} target="_blank" rel="noreferrer">Open full size ↗</a>
        </figure>
      )}
      <div className="bd-panel__photos">{h.photos.filter((p) => !h.certificate || p.src).map((p, i) => <Shot key={i} photo={p} tone={i ? 'marigold' : 'cobalt'} form={i ? 'sun' : 'half'} className="bd-panel__shot" />)}</div>
    </>);
  } else if (panel?.kind === 'community') {
    const c = paging(COMMUNITIES, 'community');
    tone = c.tone; eyebrow = 'Communities'; title = c.name;
    content = (<>
      <p className="bd-panel__lede"><T>{c.domain}</T></p>
      <Facts items={[['My role', c.role], ['Years', c.years], ['Contributed', c.contributions], ['Activities', c.activities], ['Events', c.events]]} />
      <blockquote className="bd-panel__quote"><T>{c.reflection}</T></blockquote>
      <div className="bd-panel__photos">{c.photos.map((p, i) => <Shot key={i} photo={p} tone={c.tone} form={c.emblem} className="bd-panel__shot" />)}</div>
    </>);
  } else if (panel?.kind === 'voice') {
    const v = paging(VOICES, 'voice');
    tone = 'lilac'; eyebrow = 'The Art of Speaking Up'; title = v.kind;
    content = (<>
      <p className="bd-panel__lede"><T>{v.event}</T></p>
      <Facts items={[[v.headLabel, v.headline], [v.subLabel, v.sub], ['Year', v.year], ['Role', v.role], ['Outcome', v.outcome]]} />
      <blockquote className="bd-panel__quote"><T>{v.note}</T></blockquote>
      <div className="bd-panel__photos"><Shot photo={v.photo} tone="lilac" form="arch" className="bd-panel__shot" /></div>
    </>);
  } else if (panel?.kind === 'culture') {
    tone = 'sage'; eyebrow = 'Across Cultures'; title = EXCHANGE.programme;
    content = (<>
      <Facts items={[['Host', EXCHANGE.host], ['Where', EXCHANGE.place], ['When', EXCHANGE.dates], ['Exposure', EXCHANGE.exposure], ['Interactions', EXCHANGE.interactions], ['Collaboration', EXCHANGE.collaboration]]} />
      <blockquote className="bd-panel__quote"><T>{EXCHANGE.reflection}</T></blockquote>
      <div className="bd-panel__photos">{EXCHANGE.frames.map((x, i) => <Shot key={i} photo={x.photo} tone="sage" form="scene" className="bd-panel__shot" />)}</div>
    </>);
  }

  return (
    <section id="beyond" ref={root} className="bd" aria-label="Beyond">
      <Progress reduced={reduced} />
      <Opening go={go} />
      <Diaries open={open} />
      <Communities open={open} />
      <Speaking open={open} />
      <Cultures open={open} />
      <Panel tone={tone} open={!!panel} onClose={close} eyebrow={eyebrow} title={title} count={count} onPrev={prev} onNext={next}>{content}</Panel>
    </section>
  );
}
