/*
 * The spread's choreography: paper is laid down, the portrait uncovered, small things set
 * round it and the handwriting written; then the headline rises word by word and the rest
 * follows quietly. After that only scrolling and the pointer move anything. The page is
 * complete as rendered, so with reduced motion none of this runs.
 */
import { useLayoutEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useAboutMotion(root: RefObject<HTMLElement | null>, reduced: boolean) {
  useLayoutEffect(() => {
    const el = root.current;
    if (!el || reduced) return;
    const all = (s: string) => gsap.utils.toArray<HTMLElement>(s, el);
    const cleanups: (() => void)[] = [];

    const ctx = gsap.context(() => {
      const arrive = (trigger: Element, start = 'top 90%') => ({ trigger, start });
      const wait = (n: Element, key: string) => Number((n as HTMLElement).dataset[key]) || 0;
      /** what an element waits for: its nearest block that is itself never moved */
      const anchor = (n: Element) => n.closest('p, li, figcaption, .ap-things') ?? n.parentElement!;

      /* ── paper, then the portrait: laid down, then uncovered ── */
      const photo = el.querySelector('.ap-portrait')!;
      gsap.from('[data-sheet]', { xPercent: -14, autoAlpha: 0, duration: 1.5, ease: 'power3.out', scrollTrigger: arrive(photo) });
      all('[data-layer]').forEach((n, i) =>
        gsap.from(n, { autoAlpha: 0, y: 60, scale: 1.14, rotation: i % 2 ? 9 : -9, duration: 1.5, delay: wait(n, 'layer'), ease: 'power3.out', scrollTrigger: arrive(photo) }),
      );
      gsap.from('[data-photo]', { autoAlpha: 0, y: 54, scale: 1.05, rotation: 4, duration: 1.4, delay: 0.15, ease: 'power3.out', scrollTrigger: arrive(photo) });
      gsap.fromTo('[data-mask]', { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, delay: 0.5, ease: 'power3.inOut', scrollTrigger: arrive(photo) });
      gsap.from('[data-mask] img', { scale: 1.38, duration: 2.4, delay: 0.5, ease: 'power3.out', scrollTrigger: arrive(photo) });
      all('[data-pop]').forEach((n) =>
        gsap.from(n, { autoAlpha: 0, scale: 0.7, rotation: -12, duration: 1.1, delay: wait(n, 'pop'), ease: 'back.out(1.5)', scrollTrigger: arrive(n.parentElement!, 'top 95%') }),
      );

      /* ── handwriting is written left to right, and its strokes drawn ── */
      all('[data-write]').forEach((n) =>
        gsap.fromTo(
          n,
          { clipPath: 'inset(-30% 100% -30% -4%)' },
          { clipPath: 'inset(-30% -4% -30% -4%)', duration: Math.min(1.6, 0.35 + (n.textContent?.length ?? 0) * 0.032), delay: wait(n, 'write'), ease: 'none', clearProps: 'clipPath', scrollTrigger: arrive(anchor(n), 'top 94%') },
        ),
      );
      all('[data-draw]').forEach((n) => {
        const path = n as unknown as SVGPathElement;
        const length = path.getTotalLength();
        gsap.fromTo(path, { strokeDasharray: length, strokeDashoffset: length, autoAlpha: 0 }, { strokeDashoffset: 0, autoAlpha: 1, duration: 1, delay: wait(n, 'draw'), ease: 'power2.inOut', scrollTrigger: arrive(anchor((n as unknown as SVGElement).ownerSVGElement!), 'top 94%') });
      });

      /* ── the headline, word by word; then the quieter things ── */
      all('[data-word]').forEach((n, i) =>
        gsap.from(n, { yPercent: 114, duration: 1.2, delay: 0.15 + i * 0.11, ease: 'power4.out', scrollTrigger: arrive(el.querySelector('.ap-title')!) }),
      );
      all('[data-rise]').forEach((n) =>
        gsap.from(n, { autoAlpha: 0, y: 18, duration: 1.1, delay: wait(n, 'rise'), ease: 'power3.out', scrollTrigger: arrive(anchor(n) === n.parentElement ? n : anchor(n), 'top 97%') }),
      );
      const things = el.querySelector('.ap-things ul')!;
      all('[data-thing]').forEach((n, i) =>
        gsap.from(n, { autoAlpha: 0, y: 34, rotation: i % 2 ? 7 : -7, duration: 0.9, delay: 0.5 + i * 0.09, ease: 'back.out(1.4)', scrollTrigger: arrive(things, 'top 95%') }),
      );

      /* ── layers part gently as the page scrolls; the flowers turn a little with them ── */
      all('[data-parallax]').forEach((n) => {
        const by = Number(n.dataset.parallax);
        const turn = Number(n.dataset.turn) || 0;
        gsap.fromTo(n, { y: by, rotation: -turn / 2 }, { y: -by, rotation: turn / 2, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.8 } });
      });

      /* ── the left page answers the pointer: each layer moves by its depth ── */
      const visual = el.querySelector<HTMLElement>('.ap-visual');
      if (visual && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        const layers = all('[data-depth]').map((n) => ({
          depth: Number(n.dataset.depth),
          x: gsap.quickTo(n, 'x', { duration: 0.9, ease: 'power3.out' }),
          y: gsap.quickTo(n, 'y', { duration: 0.9, ease: 'power3.out' }),
        }));
        const tilt = el.querySelector('[data-tilt]')!;
        gsap.set(tilt, { transformPerspective: 900 });
        const turnY = gsap.quickTo(tilt, 'rotationY', { duration: 0.8, ease: 'power3.out' });
        const turnX = gsap.quickTo(tilt, 'rotationX', { duration: 0.8, ease: 'power3.out' });
        const follow = (px: number, py: number) => {
          layers.forEach((l) => { l.x(px * l.depth); l.y(py * l.depth * 0.7); });
          turnY(px * 6);
          turnX(py * -5);
        };
        const move = (e: PointerEvent) => {
          const r = visual.getBoundingClientRect();
          follow((e.clientX - r.left) / r.width - 0.5, (e.clientY - r.top) / r.height - 0.5);
        };
        const leave = () => follow(0, 0);
        visual.addEventListener('pointermove', move);
        visual.addEventListener('pointerleave', leave);
        cleanups.push(() => {
          visual.removeEventListener('pointermove', move);
          visual.removeEventListener('pointerleave', leave);
        });
      }
    }, el);

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, [root, reduced]);
}
