import { useLayoutEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { useReducedMotion } from './useReducedMotion';

/**
 * The cover's entrance, in the order of a magazine being opened:
 * frame draws → header → masthead (masked, line by line) → photographs →
 * botanicals → copy → footer.
 */
export function useCoverIntro(root: RefObject<HTMLElement | null>) {
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    if (reduced) {
      el.dataset.motion = 'done';
      return;
    }

    let ctx: gsap.Context | undefined;
    let cancelled = false;

    const run = () => {
      if (cancelled) return;
      ctx = gsap.context(() => {
        const q = gsap.utils.selector(el);
        const frame = q('[data-intro="frame"]');
        const lines1 = q('[data-intro="letter"][data-line="1"]');
        const lines2 = q('[data-intro="letter"][data-line="2"]');
        const pols = q('[data-intro="polaroid"]');
        const bots = q('[data-intro="botanical"]');

        // starting poses first, then reveal the DOM (CSS hides [data-intro] while pending)
        gsap.set(frame.slice(0, 1).concat(frame.slice(2, 3)), { scaleX: 0 });
        gsap.set(frame.slice(1, 2).concat(frame.slice(3, 4)), { scaleY: 0 });
        gsap.set(q('[data-intro="header"]'), { y: -14, autoAlpha: 0 });
        gsap.set([...lines1, ...lines2], { yPercent: 118, opacity: 1 });
        gsap.set(pols, { y: 90, autoAlpha: 0, scale: 0.93, rotation: () => gsap.utils.random(-5, 5) });
        gsap.set(bots, { autoAlpha: 0, scale: 0.86 });
        gsap.set([...q('[data-intro="copy"]'), ...q('[data-intro="footer"]')], { y: 16, autoAlpha: 0 });
        el.dataset.motion = 'running';

        const tl = gsap.timeline({
          defaults: { ease: 'power3.out' },
          onComplete: () => {
            gsap.set(q('[data-intro]'), { clearProps: 'transform,opacity,visibility' });
            el.dataset.motion = 'done';
          },
        });

        if (import.meta.env.DEV) (window as unknown as { __introTl?: gsap.core.Timeline }).__introTl = tl;

        tl.to(frame.slice(0, 1).concat(frame.slice(2, 3)), { scaleX: 1, duration: 1.4, ease: 'power2.inOut', stagger: 0.12 }, 0)
          .to(frame.slice(1, 2).concat(frame.slice(3, 4)), { scaleY: 1, duration: 1.4, ease: 'power2.inOut', stagger: 0.12 }, 0.1)
          .to(q('[data-intro="header"]'), { y: 0, autoAlpha: 1, duration: 0.9 }, 0.45)
          .to(lines1, { yPercent: 0, duration: 1.25, ease: 'power4.out', stagger: 0.05 }, 0.8)
          .to(lines2, { yPercent: 0, duration: 1.25, ease: 'power4.out', stagger: 0.06 }, 1.1)
          .to(pols, { y: 0, autoAlpha: 1, scale: 1, rotation: 0, duration: 1.3, ease: 'expo.out', stagger: 0.16 }, 1.45)
          .to(bots, { autoAlpha: 1, scale: 1, duration: 1.5, ease: 'power2.out', stagger: 0.15 }, 2.05)
          .to(q('[data-intro="copy"]'), { y: 0, autoAlpha: 1, duration: 1 }, 2.5)
          .to(q('[data-intro="footer"]'), { y: 0, autoAlpha: 1, duration: 0.9 }, 2.75);
      }, el);
    };

    // wait for the display face so the masthead never jumps
    Promise.race([
      document.fonts?.ready ?? Promise.resolve(),
      new Promise((r) => setTimeout(r, 1800)),
    ]).then(run);

    return () => {
      cancelled = true;
      ctx?.revert();
      delete el.dataset.motion;
    };
  }, [reduced, root]);
}
