import type { MouseEvent } from 'react';
import { scrollToSection } from '../../hooks/scrollToSection';

/**
 * Cover links to a chapter of this same page scroll there (the way the header does),
 * rather than reloading the page through a redirect. Oddments, a separate page, and
 * modified clicks keep their ordinary link behaviour.
 */
export const toChapter = (to: string) => (e: MouseEvent) => {
  if (to === '/oddments' || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  scrollToSection(to.slice(1));
};
