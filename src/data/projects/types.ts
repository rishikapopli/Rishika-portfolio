/** the filters on the index; add one here and it appears when a project uses it */
export type Category = 'Artificial Intelligence' | 'Full Stack' | 'Frontend' | 'Team Builds';
export const CATEGORIES: Category[] = ['Artificial Intelligence', 'Full Stack', 'Frontend', 'Team Builds'];

/** each project's own treatment, on the index and on its case study */
export type Tone = 'blue' | 'mint' | 'navy' | 'butter' | 'ice' | 'coral' | 'paper';

export interface Shot { src: string; width: number; height: number; label: string; alt: string }
export const shot = (name: string, width: number, height: number, label: string, alt: string): Shot => ({ src: `/images/projects/${name}.webp`, width, height, label, alt });

export interface Link { label: string; url: string }
export interface Titled { title: string; text: string }
/** one level of a system, top to bottom; `via` labels the step down to the next */
export interface Tier { label: string; nodes: { name: string; detail?: string }[]; via?: string }
export interface Flow { title: string; steps: string[]; note?: string }
export interface Challenge { title: string; challenge: string; approach: string }

/**
 * One case study. Any text in [square brackets] is a gap for me to fill: the page marks it
 * clearly, so nothing unknown is ever passed off as fact.
 */
export interface Project {
  slug: string;
  name: string;
  /** the short field shown beside the name on the index */
  kind: string;
  year: string;
  categories: Category[];
  projectType: string;
  tagline: string;
  /** one line for the index */
  blurb: string;
  /** a few technologies for the index */
  tags: string[];
  summary: string;
  tone: Tone;
  status: string;
  repos: Link[];
  live?: string;
  docs: Link[];
  problem: { lead: string; body: string[]; who: string; gaps: string };
  why: string;
  research: { known: string[]; supply: string };
  solution: { vision: string; how: string[]; distinct: Titled[] };
  features: Titled[];
  architecture: { intro: string; tiers: Tier[]; flows: Flow[] };
  code?: { file: string; url: string; caption: string; text: string };
  stack: { role: string; items: string }[];
  role: { summary: string; points: string[]; supply: string };
  challenges: { items: Challenge[]; supply: string };
  outcomes: { verified: string[]; supply: string[] };
  learnings: string;
  /** screenshots of the product; leave empty and the page asks for them */
  shots: Shot[];
}

export const repo = (name: string) => `https://github.com/rishikapopli/${name}`;
export const file = (name: string, path: string) => `https://github.com/rishikapopli/${name}/blob/main/${path}`;
