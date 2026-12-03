import { useLayoutEffect, type RefObject } from 'react';

/** Sets a one-line name as large as its measure allows, up to a ceiling. */
export function useFitName(ref: RefObject<HTMLElement | null>, name: string) {
  useLayoutEffect(() => {
    const el = ref.current;
    const line = el?.firstElementChild as HTMLElement | null;
    if (!el || !line) return;
    const fit = () => {
      el.style.fontSize = '100px';
      const natural = line.offsetWidth;
      if (!natural) return;
      // never so tall that the name pushes the picture off a short screen
      const ceiling = Math.min(300, Math.max(150, window.innerHeight * 0.27));
      el.style.fontSize = `${Math.min(ceiling, (el.clientWidth / natural) * 99.4)}px`;
    };
    fit();
    const watch = new ResizeObserver(() => fit());
    watch.observe(el.parentElement!);
    document.fonts?.ready.then(fit);
    return () => watch.disconnect();
  }, [ref, name]);
}
