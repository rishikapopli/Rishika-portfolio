import type { MouseEvent } from 'react';
import type { Project } from '../../data/projects';

/** a passage between the homepage and a case study: where to, and what the curtain wears */
export interface Journey {
  to: string;
  state?: unknown;
  project: Project;
  /** where the press happened; absent when the reader did not press anything */
  from?: { x: number; y: number };
}

let stage: ((j: Journey) => void) | null = null;
export const hang = (run: ((j: Journey) => void) | null) => { stage = run; };

/** travels behind the curtain; false when there is none, so the link can behave as usual */
export function travel(j: Journey): boolean {
  if (!stage) return false;
  stage(j);
  return true;
}

/** a link's click, taken over only when it is a plain one (new tabs still work) */
export function travelOn(e: MouseEvent<HTMLElement>, j: Omit<Journey, 'from'>) {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const r = e.currentTarget.getBoundingClientRect();
  // a keyboard press has no pointer, so open from the middle of the control
  const from = e.clientX || e.clientY ? { x: e.clientX, y: e.clientY } : { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  if (travel({ ...j, from })) e.preventDefault();
}
