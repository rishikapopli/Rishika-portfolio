/** Scrolls the continuous page to a section and moves keyboard focus to its heading. */
export function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.querySelector<HTMLElement>('[data-focus]')?.focus({ preventScroll: true });
  el.scrollIntoView({ behavior: still ? 'instant' : 'smooth', block: 'start' });
}
