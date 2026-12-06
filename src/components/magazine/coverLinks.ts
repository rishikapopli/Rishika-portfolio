import type { MouseEvent } from 'react';
import { scrollToSection } from '../../hooks/scrollToSection';
import { goTo, isDest } from '../transition/chapters';

/**
 * Cover links to a chapter of this same page scroll there (the way the header does),
 * rather than reloading the page through a redirect. Oddments, a separate page, and
 * modified clicks keep their ordinary link behaviour.
 */
export const toChapter = (to: string) => (e: MouseEvent) => {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const id = to.slice(1);
  if (isDest(id) && goTo(id)) { e.preventDefault(); return; }
  if (to === '/oddments') return;
  e.preventDefault();
  scrollToSection(id);
};
