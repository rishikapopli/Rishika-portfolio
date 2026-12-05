/**
 * PROJECTS — the data behind the index and every case study. Presentation lives elsewhere.
 *
 * Source of truth: the public repositories at github.com/rishikapopli (READMEs, manifests,
 * source files and commit history), read in December 2026.
 *
 * TO ADD A PROJECT: copy one of the files beside this one, edit it, and add it to the list
 * below. It gets a line on the index, its own page at /projects/<slug>, and a place in the
 * previous / next order.
 */
import { oraya } from './oraya';
import { jurisai } from './jurisai';
import { hireflow } from './hireflow';
import { campusride } from './campusride';
import { careermate } from './careermate';
import { lumerie } from './lumerie';
import { folioOne } from './folio-one';
import type { Project } from './types';

export * from './types';

export const PROJECTS: Project[] = [oraya, jurisai, hireflow, campusride, careermate, lumerie, folioOne];

export const GITHUB = 'https://github.com/rishikapopli';

/** the cover shows these two lines on the way into this chapter */
export const PROJECTS_BRIDGE = { label: 'Chapter 02 · Selected work', line: 'Seven projects.' };

export const PROJECTS_INTRO =
  'A collection of experiments, products and ideas brought to life through code, curiosity and collaboration.';

export const numberOf = (p: Project) => PROJECTS.indexOf(p) + 1;
export const two = (n: number) => String(n).padStart(2, '0');
