import { useLayoutEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { useReducedMotion } from './useReducedMotion';

/* Where each letter starts, in ems of the wordmark: art-directed, so it looks unruly but replays the same.
   [x, y, spin, tip (rotateX), turn (rotateY), scale] */
const POSES: [number, number, number, number, number, number][] = [
  [-1.4, -0.9, -48, 70, 0, 1.9], [0.3, -1.5, 22, -90, 30, 0.45], [-0.5, 1.3, -16, 0, -110, 1.4],
  [0.8, -0.8, 64, 40, 0, 0.6], [-0.2, 1.6, -72, -60, 20, 1.7], [1.1, 0.7, 30, 0, 120, 0.5],
  [1.7, -1.1, -34, 80, -20, 1.55], [-1.2, 0.9, 52, -45, 0, 0.55], [0.4, 1.4, -24, 0, 95, 1.8],
  [-0.7, -1.2, 40, 75, 0, 0.65], [1.3, 1.1, -58, -70, -30, 1.45], [0.9, -0.6, 18, 0, -90, 0.7],
];

/**
 * The letters arrive from everywhere, crowd into each other, then spring apart into the wordmark.
 * `echo` letters follow a beat later, which draws a lavender trail.
 */
export function addLetterSequence(tl: gsap.core.Timeline, letters: HTMLElement[], at: number, from: 'scatter' | 'rest') {
  if (!letters.length) return;
  const size = parseFloat(getComputedStyle(letters[0]).fontSize);
  // the point each line crowds towards
  const centre = new Map<string, number>();
  ['1', '2'].forEach((n) => {
    const line = letters.filter((l) => l.dataset.line === n);
    const first = line[0]?.parentElement;
    const last = line[line.length - 1]?.parentElement;
    if (first && last) centre.set(n, (first.offsetLeft + last.offsetLeft + last.offsetWidth) / 2);
  });
  const crowdX = (_: number, l: HTMLElement) => {
    const slot = l.parentElement!;
    return ((centre.get(l.dataset.line!) ?? 0) - (slot.offsetLeft + slot.offsetWidth / 2)) * 0.42;
  };

  if (from === 'scatter') {
    tl.set(letters, {
      x: (i: number) => POSES[i % POSES.length][0] * size,
      y: (i: number) => POSES[i % POSES.length][1] * size,
      rotation: (i: number) => POSES[i % POSES.length][2],
      rotationX: (i: number) => POSES[i % POSES.length][3],
      rotationY: (i: number) => POSES[i % POSES.length][4],
      scale: (i: number) => POSES[i % POSES.length][5],
      transformPerspective: 900,
      opacity: 0,
    }, 0)
      .to(letters, { opacity: 1, duration: 0.3, ease: 'none', stagger: { each: 0.035, from: 'random' } }, at);
  }

  const crowd = from === 'scatter' ? 0.8 : 0.3;
  tl.to(letters, {
    x: crowdX,
    y: (i: number) => (i % 2 ? -0.09 : 0.07) * size,
    rotation: (i: number) => (i % 3 - 1) * 15 + (i % 2 ? 5 : -5),
    rotationX: 0,
    rotationY: (i: number) => (i % 2 ? 28 : -28),
    scale: 1.12,
    transformPerspective: 900,
    duration: crowd,
    ease: from === 'scatter' ? 'power3.inOut' : 'power2.in',
    stagger: 0.022,
  }, at)
    .to(letters, {
      x: 0, y: 0, rotation: 0, rotationY: 0, scale: 1,
      duration: 1.15,
      ease: 'elastic.out(1, 0.58)',
      stagger: { each: 0.032, from: 'center' },
    }, at + crowd + 0.14);
}

/**
 * The cover's entrance, in the order of a scrapbook being made:
 * frame draws → the name assembles → photographs are dealt → flowers bloom → copy is set.
 * Everything animates inner layers only; the scroll transition owns the outer ones.
 * Navigation is never blocked, and scrolling early simply fast-forwards the sequence.
 */
export function useCoverIntro(root: RefObject<HTMLElement | null>, skip = false) {
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    // arriving part-way down (a deep link, a reload, the way back from Oddments) needs no overture
    if (reduced || skip || window.scrollY > 80) {
      el.dataset.motion = 'done';
      return;
    }

    let ctx: gsap.Context | undefined;
    let tl: gsap.core.Timeline | undefined;
    let cancelled = false;
    let cap = 0;
    const hurry = () => {
      if (window.scrollY > 24) tl?.timeScale(5);
    };
    el.dataset.motion = 'pending';

    const run = () => {
      if (cancelled) return;
      ctx = gsap.context(() => {
        const q = gsap.utils.selector(el);
        const part = (name: string) => q(`[data-intro="${name}"]`) as HTMLElement[];
        const frame = part('frame');
        const letters = q('.masthead .ltr') as HTMLElement[];
        const echoes = q('.cv-echo .ltr-e') as HTMLElement[];
        const pols = part('polaroid');
        const bots = part('botanical');
        const vw = window.innerWidth;
        const vh = window.innerHeight;

        tl = gsap.timeline({
          onComplete: () => {
            gsap.set(q('[data-intro]'), { clearProps: 'transform,opacity,visibility,clipPath' });
            el.dataset.motion = 'done';
          },
        });

        const across = [frame[0], frame[2]];
        const down = [frame[1], frame[3]];
        tl.fromTo(across, { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: 'power2.inOut', stagger: 0.1 }, 0)
          .fromTo(down, { scaleY: 0 }, { scaleY: 1, duration: 1.1, ease: 'power2.inOut', stagger: 0.1 }, 0.08);

        addLetterSequence(tl, letters, 0.08, 'scatter');
        addLetterSequence(tl, echoes, 0.17, 'scatter');

        tl.fromTo(
          pols,
          {
            x: (i: number) => [0.18, 0.3, -0.12, 0.1][i % 4] * vw,
            y: (i: number) => [-0.75, -0.35, 0.5, 0.65][i % 4] * vh,
            rotation: (i: number) => [-42, 55, -28, 36][i % 4],
            rotationY: (i: number) => [40, -65, 55, -35][i % 4],
            scale: 1.35,
            opacity: 0,
            transformPerspective: 1100,
          },
          { x: 0, y: 0, rotation: 0, rotationY: 0, scale: 1, opacity: 1, duration: 1.15, ease: 'back.out(1.25)', stagger: 0.17 },
          0.75,
        )
          .from(q('.collage .tape'), { scaleX: 0, opacity: 0, duration: 0.45, ease: 'back.out(2)', stagger: 0.12, clearProps: 'transform,opacity' }, 1.9)
          .from(q('.collage .clip'), { y: -46, opacity: 0, duration: 0.6, ease: 'bounce.out', clearProps: 'transform,opacity' }, 2.0)
          .fromTo(
            bots,
            { scale: 0.1, rotation: (i: number) => (i % 2 ? 160 : -160), opacity: 0, clipPath: 'circle(0% at 50% 50%)' },
            { scale: 1, rotation: 0, opacity: 1, clipPath: 'circle(80% at 50% 50%)', duration: 1.15, ease: 'back.out(1.5)', stagger: 0.14 },
            1.35,
          )
          .fromTo(part('rule'), { scaleX: 0, opacity: 1 }, { scaleX: 1, duration: 0.8, ease: 'power3.inOut' }, 1.35)
          .fromTo(part('line'), { y: 22, opacity: 0, rotationX: -70, transformPerspective: 600 }, { y: 0, opacity: 1, rotationX: 0, duration: 0.75, ease: 'power3.out', stagger: 0.09 }, 1.5)
          .fromTo(part('coverline'), { x: (i: number) => 70 + i * 24, rotation: (i: number) => [5, -4, 6][i % 3], opacity: 0 }, { x: 0, rotation: 0, opacity: 1, duration: 0.9, ease: 'back.out(1.6)', stagger: 0.13 }, 1.7)
          .fromTo(part('footer'), { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', stagger: 0.08 }, 2.1);

        if (import.meta.env.DEV) (window as unknown as { __introTl?: gsap.core.Timeline }).__introTl = tl; // for scrubbing while art directing
        el.dataset.motion = 'running';
        window.addEventListener('scroll', hurry, { passive: true });
        // on a struggling device the sequence is cut short rather than leaving the page half set
        cap = window.setTimeout(() => tl?.progress(1), 6000);
      }, el);
    };

    // wait for the display face so the letters are measured at their real widths
    Promise.race([
      document.fonts?.ready ?? Promise.resolve(),
      new Promise((r) => setTimeout(r, 1200)),
    ]).then(run);

    return () => {
      cancelled = true;
      window.clearTimeout(cap);
      window.removeEventListener('scroll', hurry);
      ctx?.revert();
      delete el.dataset.motion;
    };
  }, [reduced, root, skip]);
}
