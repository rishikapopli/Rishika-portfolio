import type { Project } from '../../data/projects';

/** each project's own pastel, and the deep shade its lettering is printed in */
export interface Colours { paper: string; deep: string }

const COLOURS: Record<string, Colours> = {
  oraya: { paper: '#D9C8F1', deep: '#3A2352' },
  jurisai: { paper: '#C3CDF4', deep: '#1E2961' },
  hireflow: { paper: '#F7E7A3', deep: '#4D3C0C' },
  campusride: { paper: '#F6BCAA', deep: '#6B2214' },
  careermate: { paper: '#C9E3D4', deep: '#16402E' },
  lumerie: { paper: '#F4CBDA', deep: '#6E1B3F' },
  'folio-one': { paper: '#F8D9BC', deep: '#63300F' },
};
const SPARE = Object.values(COLOURS);

export const coloursOf = (p: Project, number: number): Colours => COLOURS[p.slug] ?? SPARE[number % SPARE.length];

/** where a project stands, in a word or two, taken from the longer note in its data */
export function standing(p: Project): string {
  if (p.live) return 'Live';
  const first = p.status.split(/\.|,|:| with | for /)[0].replace(/^An? /, '');
  return first.charAt(0).toUpperCase() + first.slice(1);
}
