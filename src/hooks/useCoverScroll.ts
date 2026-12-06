import { useLayoutEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from './useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

/** One print used to open up until it filled the screen. With personal portraits that blew a face up
 * far past its resolution, so every print is thrown clear instead and About simply rises in. */
const ZOOM_HERO = false;

/** the roomy layout where the cover can hold still while it comes apart */
const ROOMY = '(min-width: 1001px) and (min-height: 640px)';
/** one column: phones and tablets */
const STACKED = '(min-width: 701px) and (max-width: 1000.98px)';
/** phones: the prints become a swipeable rail, so they are not thrown aside by scrolling */
const RAIL = '(max-width: 700.98px)';
/** two columns, but too short to hold the cover still */
const SHORT = '(min-width: 1001px) and (max-height: 639.98px)';

/* where each loose object is thrown: [x in widths, y in heights, spin] */
const FLOWERS: Record<string, [number, number, number]> = {
  lavender: [0.34, -0.62, 290],
  sprig: [-0.34, 0.3, -130],
  hydrangea: [-0.16, 0.5, 220],
  daisy: [-0.46, -0.28, -250],
};
const PRINTS: Record<string, [number, number, number]> = {
  book: [0.42, -0.34, 48],
  window: [-0.74, 0.62, -52],
  sea: [0.36, 0.72, 40],
  sunset: [-0.4, -0.7, -40],
};
const LIFT = [-0.52, -0.3, -0.66, -0.4, -0.58, -0.34, -0.7];

/** How each letter of the name leaves: spreading from the middle of its line, tumbling in depth. */
function scatterLetters(tl: gsap.core.Timeline, letters: HTMLElement[], reach: number, at: number, duration: number, fade: number) {
  ['1', '2'].forEach((n) => {
    const line = letters.filter((l) => l.dataset.line === n);
    const mid = (line.length - 1) / 2;
    const up = n === '1' ? 1 : -0.75;
    tl.fromTo(
      line,
      { x: 0, y: 0, rotation: 0, rotationY: 0, rotationX: 0, scale: 1, opacity: 1 },
      {
        x: (i: number) => (i - mid) * window.innerWidth * reach + (n === '1' ? -1 : 1) * window.innerWidth * reach * 1.2,
        y: (i: number) => LIFT[i % LIFT.length] * window.innerHeight * up * reach * 8,
        rotation: (i: number) => (i - mid) * 17 + (i % 2 ? 14 : -14),
        rotationY: (i: number) => (i % 2 ? 80 : -80),
        rotationX: (i: number) => (i % 3 - 1) * 55,
        scale: (i: number) => (i % 3 === 0 ? 1.55 : 0.75),
        transformPerspective: 900,
        opacity: fade,
        duration,
        stagger: { each: 0.012, from: 'edges' },
        immediateRender: false,
      },
      at,
    );
  });
}

/** Layout position of a print's picture, ignoring whatever its animation layers are doing. */
function measure(cover: HTMLElement, print: HTMLElement) {
  const collage = print.offsetParent as HTMLElement;
  const picture = print.querySelector<HTMLElement>('.polaroid__photo')!;
  const base = cover.getBoundingClientRect();
  const box = collage.getBoundingClientRect();
  const top = print.offsetWidth * 0.062; // the print's top border
  const w = picture.offsetWidth;
  const h = picture.offsetHeight;
  return {
    w,
    h,
    origin: top + h / 2,
    cx: box.left - base.left + print.offsetLeft + print.offsetWidth / 2,
    cy: box.top - base.top + print.offsetTop + top + h / 2,
  };
}

/**
 * Opens a print up like a camera moving in: the size grows by an even proportion at every
 * step and the position stays locked to the size, so it neither lurches nor swoops.
 * Its paper border melts away on the way, leaving only the picture.
 */
function openPrint(
  tl: gsap.core.Timeline,
  hero: HTMLElement,
  aim: () => { x: number; y: number; scale: number; origin: number },
  at: number,
  duration: number,
) {
  const paper = hero.querySelector<HTMLElement>('.polaroid')!;
  const tilt = parseFloat(getComputedStyle(paper).getPropertyValue('--r')) || 0;
  const tapes = [...hero.querySelectorAll<HTMLElement>('.tape')];
  const drift = hero.querySelector<HTMLElement>('.pol-drift')!;
  const zoom = { p: 0 };
  let goal: ReturnType<typeof aim> | null = null;

  /** 0 → 1 while the opening goes from `from` to `to` */
  const through = (from: number, to: number) => gsap.utils.clamp(0, 1, (zoom.p - from) / (to - from));
  // worked out from the opening itself on every frame, so scrolling back always restores the print
  const dress = () => {
    const open = zoom.p > 0.001;
    paper.toggleAttribute('data-open', open); // sheds its shadow and paper texture
    if (open) paper.style.setProperty('--print-border', `${(1 - through(0.08, 0.55)) * 100}%`);
    else paper.style.removeProperty('--print-border');
    tapes.forEach((t) => (t.style.opacity = open ? String(1 - through(0, 0.25)) : ''));
    if (open) drift.style.setProperty('--drift', String(1 - through(0, 0.12))); // the idle drift winds down
    else drift.style.removeProperty('--drift');
  };
  const place = () => {
    dress();
    goal ??= aim();
    const scale = Math.pow(goal.scale, zoom.p);
    const travel = (scale - 1) / (goal.scale - 1);
    gsap.set(hero, { x: goal.x * travel, y: goal.y * travel, rotation: -tilt * zoom.p, scale, transformOrigin: `50% ${goal.origin}px` });
  };

  tl.fromTo(zoom, { p: 0 }, { p: 1, duration, ease: 'sine.inOut', onUpdate: place }, at);

  return {
    /** measure again after a resize */
    refresh: () => {
      goal = null;
      if (zoom.p > 0) place();
    },
    clear: () => {
      zoom.p = 0;
      dress();
      gsap.set(hero, { clearProps: 'transform,transformOrigin' });
    },
  };
}

function cinematic(track: HTMLElement) {
  const cover = track.querySelector<HTMLElement>('.cover')!;
  const q = gsap.utils.selector(track);
  const hero = ZOOM_HERO ? (q('.pol-pos[data-pol="sunset"]')[0] as HTMLElement) : null;
  track.setAttribute('data-cine', '');

  let print: ReturnType<typeof openPrint> | null = null;
  const tl = gsap.timeline({
    defaults: { ease: 'power1.in', immediateRender: false },
    scrollTrigger: {
      trigger: track,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1,
      invalidateOnRefresh: true,
      onRefresh: () => print?.refresh(),
      onUpdate: (self) => {
        cover.toggleAttribute('data-leaving', self.progress > 0.025);
        cover.toggleAttribute('data-gone', self.progress > 0.28);
      },
    },
  });

  const still = { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1 };
  const vw = () => window.innerWidth;
  const vh = () => window.innerHeight;

  // the name comes apart
  scatterLetters(tl, q('.masthead .ltr-s') as HTMLElement[], 0.052, 0.03, 0.4, 0);
  scatterLetters(tl, q('.cv-echo .ltr-s') as HTMLElement[], 0.085, 0.01, 0.4, 0);

  // type and ruling leave by the sides
  tl.fromTo(q('.intro__desc'), still, { x: () => -vw() * 0.42, y: () => vh() * 0.12, rotation: -12, opacity: 0, duration: 0.3 }, 0.02)
    .fromTo(q('.intro__vrule'), { scaleY: 1, opacity: 1 }, { scaleY: 0, opacity: 0, duration: 0.16 }, 0.02)
    .fromTo(q('.coverlines'), still, { x: () => vw() * 0.3, y: () => vh() * 0.3, rotation: 16, opacity: 0, duration: 0.32 }, 0.04)
    .fromTo(q('.mf'), { y: 0, opacity: 1 }, { y: 60, opacity: 0, duration: 0.16 }, 0)
    .fromTo(q('.frame'), { scale: 1, opacity: 1 }, { scale: 1.12, opacity: 0, duration: 0.34 }, 0.06);

  // flowers and the other prints are thrown clear, each on its own path
  q('.botanical').forEach((flower, i) => {
    const [x, y, spin] = FLOWERS[(flower as HTMLElement).dataset.bot!];
    tl.fromTo(flower.querySelector('.bot-exit'), still, { x: () => x * vw(), y: () => y * vh(), rotation: spin, scale: i % 2 ? 2.3 : 0.5, opacity: 0, duration: 0.46, ease: i % 2 ? 'power2.in' : 'power1.inOut' }, 0.02 + i * 0.025);
  });
  q('.pol-pos').forEach((other, i) => {
    if (hero && other === hero) return;
    const [x, y, spin] = PRINTS[(other as HTMLElement).dataset.pol!];
    tl.fromTo(other, still, { x: () => x * vw(), y: () => y * vh(), rotation: spin, scale: 1.3, opacity: 0, duration: 0.34, ease: 'power1.in' }, 0.03 + i * 0.015);
  });

  // the chosen print straightens and the view moves into it until it fills the page
  if (hero) {
    const m = () => measure(cover, hero);
    print = openPrint(
      tl,
      hero,
      () => {
        const at = m();
        return {
          x: cover.offsetWidth / 2 - at.cx,
          y: cover.offsetHeight / 2 - at.cy,
          scale: Math.max(cover.offsetWidth / at.w, cover.offsetHeight / at.h) * 1.12,
          origin: at.origin,
        };
      },
      0.05,
      0.7,
    );
    // it comes to the top of the pile only once the others have faded
    tl.set(hero, { zIndex: 30 }, 0.4);
  }
  tl.fromTo(q('.cv-veil'), { opacity: 0 }, { opacity: 1, duration: 0.42, ease: 'sine.inOut' }, 0.38)
    // and hands over to the next chapter, which rises across it
    .fromTo(q('.cv-bridge > *'), { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.22, stagger: 0.07, ease: 'sine.out' }, 0.55)
    .fromTo(q('.cv-strip__print'), { y: () => vh() * 0.35, opacity: 0 }, { y: 0, opacity: 1, duration: 0.26, stagger: 0.05, ease: 'sine.out' }, 0.5)
    .fromTo(q('.cv-strip__flower'), { y: 60, rotation: -25, opacity: 0 }, { y: 0, rotation: (i: number) => (i % 2 ? 14 : -10), opacity: 1, duration: 0.3, stagger: 0.06, ease: 'sine.out' }, 0.56)
    .to(q('.cv-strip__flower'), { y: () => -vh() * 0.05, duration: 0.3, stagger: 0.04, ease: 'sine.inOut' }, 0.8)
    .to(q('.cv-bridge'), { y: () => -vh() * 0.05, duration: 0.24, ease: 'sine.inOut' }, 0.76)
    .set({}, {}, 1);

  // someone tabbing back to the cover should find it assembled
  const reassemble = (e: FocusEvent) => {
    if ((e.target as Element).matches(':focus-visible') && window.scrollY > window.innerHeight * 0.1) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  };
  track.addEventListener('focusin', reassemble);

  return () => {
    print?.clear();
    if (hero) gsap.set(hero, { clearProps: 'zIndex' });
    track.removeEventListener('focusin', reassemble);
    track.removeAttribute('data-cine');
    cover.removeAttribute('data-leaving');
    cover.removeAttribute('data-gone');
  };
}

/**
 * Phones, tablets and short screens: the cover scrolls normally and loosens as it goes.
 * Only the one-column layout lets a print open to full width; beside text it would cover it.
 */
function compact(track: HTMLElement, stacked: boolean, rail = false) {
  const q = gsap.utils.selector(track);
  const scrubbed = (trigger: Element, start: string, end: string) => ({ trigger, start: `clamp(${start})`, end: `clamp(${end})`, scrub: 0.5, invalidateOnRefresh: true });
  const stage = q('.masthead-stage')[0];
  const collage = q('.collage')[0];
  const still = { x: 0, y: 0, rotation: 0 };
  const vw = () => window.innerWidth;

  // on phones the name and the flowers stay where they are, in full colour: only wider screens let them come apart
  if (!rail) {
    const name = gsap.timeline({ defaults: { ease: 'power1.in' }, scrollTrigger: scrubbed(stage, 'top 14%', 'bottom -6%') });
    scatterLetters(name, q('.masthead .ltr-s') as HTMLElement[], 0.034, 0, 1, 0.1);
    scatterLetters(name, q('.cv-echo .ltr-s') as HTMLElement[], 0.06, 0, 1, 0);

    q('.botanical').forEach((flower) => {
      const [x, , spin] = FLOWERS[(flower as HTMLElement).dataset.bot!];
      gsap.fromTo(flower.querySelector('.bot-exit'), still, { x: () => x * vw() * 1.1, y: -90, rotation: spin * 0.6, ease: 'power1.in', immediateRender: false, scrollTrigger: scrubbed(flower, 'center 40%', 'center -15%') });
    });
  }

  const prints = q('.pol-pos') as HTMLElement[];
  const hero = stacked && ZOOM_HERO ? prints.find((p) => p.dataset.pol === 'sea') : undefined;
  if (!rail) prints.filter((p) => p !== hero).forEach((print) => {
    const [x, , spin] = PRINTS[print.dataset.pol!];
    gsap.fromTo(print, still, { x: () => x * vw() * 0.7, rotation: spin * 0.55, ease: 'power1.in', immediateRender: false, scrollTrigger: scrubbed(print, 'center 36%', 'bottom -8%') });
  });

  if (!hero) return;

  // the last print widens to the full screen just as the next chapter climbs over it
  const cover = q('.cover')[0] as HTMLElement;
  // the cover's footer steps aside so it is never printed across the photograph
  gsap.fromTo(q('.mf'), { opacity: 1 }, { opacity: 0, ease: 'none', immediateRender: false, scrollTrigger: scrubbed(collage, 'center 68%', 'center 48%') });
  let print: ReturnType<typeof openPrint> | null = null;
  const opening = gsap.timeline({
    scrollTrigger: { ...scrubbed(collage, 'center 70%', 'bottom 36%'), scrub: 0.8, onRefresh: () => print?.refresh() },
  });
  print = openPrint(
    opening,
    hero,
    () => {
      const at = measure(cover, hero);
      return { x: vw() / 2 - at.cx, y: 0, scale: (vw() / at.w) * 1.04, origin: at.origin };
    },
    0,
    1,
  );
  return () => print?.clear();
}

/**
 * The turn from the cover into Projects. Scrolling stays native throughout: nothing is
 * captured or snapped, the animation simply follows the scroll position both ways.
 */
export function useCoverScroll(track: RefObject<HTMLElement | null>) {
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    const el = track.current;
    if (!el || reduced) return;
    const mm = gsap.matchMedia();
    mm.add(ROOMY, () => cinematic(el));
    mm.add(STACKED, () => compact(el, true));
    mm.add(RAIL, () => compact(el, true, true));
    mm.add(SHORT, () => compact(el, false));
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => mm.revert();
  }, [track, reduced]);
}
