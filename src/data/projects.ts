/**
 * Projects ledger content. Edit here only.
 * Real entries come from the existing portfolio files (ORAYA, JurisAI). Anything not yet
 * supplied is left as a [bracketed] placeholder and is rendered muted, flagged for completion.
 */
export type ProjectCategory = 'Artificial Intelligence' | 'Machine Learning' | 'Web Engineering';

export interface Project {
  slug: string;
  name: string;
  category: ProjectCategory;
  year: string;
  description: string;
  stack: string[];
  role: string;
  highlight: string;
  /** Case-study destination. Leave undefined until the case study exists. */
  caseStudy?: string;
  /** true when the slot is reserved and its facts are still to be supplied */
  reserved?: boolean;
}

/** the cover shows these two lines on the way into this chapter */
export const PROJECTS_BRIDGE = { label: 'Page 02 · Selected work', line: 'A short, honest ledger.' };

export const PROJECTS_INTRO =
  'A short, honest ledger: what each project is, what it is made of, and where my part begins. Point at a line to read it.';

export const PROJECT_FILTERS: Array<'All' | ProjectCategory> = [
  'All', 'Artificial Intelligence', 'Machine Learning', 'Web Engineering',
];

export const PROJECTS: Project[] = [
  {
    slug: 'oraya',
    name: 'ORAYA',
    category: 'Artificial Intelligence',
    year: '2026',
    description: 'An AI-driven project built to bring clarity and structure to a complex user workflow.',
    stack: ['Python', 'React', 'AI / LLM pipeline', '[Add exact stack]'],
    role: '[Add your exact role on ORAYA]',
    highlight: '[Add a short technical highlight: model orchestration, latency or evaluation]',
  },
  {
    slug: 'jurisai',
    name: 'JurisAI',
    category: 'Artificial Intelligence',
    year: '2026',
    description: 'An AI-assisted legal intelligence tool exploring clearer navigation of legal documents and workflows.',
    stack: ['AI / NLP', 'Python', 'Web interface', '[Add exact stack]'],
    role: '[Add your exact role on JurisAI]',
    highlight: '[Add a short technical highlight: retrieval, grounding or verification]',
  },
  {
    slug: 'ml-build',
    name: '[ML project]',
    category: 'Machine Learning',
    year: '[Year]',
    description: '[Reserved for a machine learning model, dataset pipeline or predictive experiment.]',
    stack: ['Python', '[Add stack]'],
    role: '[Add your role]',
    highlight: '[Add a short technical highlight]',
    reserved: true,
  },
  {
    slug: 'web-build',
    name: '[Web project]',
    category: 'Web Engineering',
    year: '[Year]',
    description: '[Reserved for a web project, full-stack build or hackathon product.]',
    stack: ['[Add stack]'],
    role: '[Add your role]',
    highlight: '[Add a short technical highlight]',
    reserved: true,
  },
];
