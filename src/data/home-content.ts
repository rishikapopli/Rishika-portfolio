/*
 * Homepage copy. Text here comes from the original portfolio implementation.
 * Anything in [square brackets] is an editable placeholder to be replaced with real material.
 */

export const ABOUT = {
  title: 'Engineering with',
  titleItalic: 'an editor’s eye.',
  lead:
    'I study Computer Science & Engineering, and I am most at home at the seam where intelligent systems meet deliberate visual storytelling.',
  paragraphs: [
    'Most software asks you to choose between technical rigour and personal voice. I prefer working in the space where both sharpen each other. Whether I am prototyping an AI-assisted tool like ORAYA or JurisAI, or shaping how a web application reads on a small screen, I care deeply about clarity, structure, and honest craft.',
    'Good engineering rarely needs to shout. It shows up in clean data models, calm interfaces, and decisions you can actually explain. Outside of writing code, I bring the same curiosity to debating, travel, and collecting small visual details that eventually find their way back into the things I build.',
  ],
  quote:
    'Clarity is a form of care — in code architecture, in how an AI system explains itself, and in the whitespace around a headline.',
  facts: [
    { label: 'Current focus', value: 'AI systems & product engineering' },
    { label: 'Education', value: 'B.E. CSE · Chitkara University' },
    { label: 'Outside code', value: 'MUN, debating & visual notes' },
  ],
  facets: [
    {
      word: 'builds',
      note: 'I like taking an abstract idea — an AI workflow, a rough interface sketch, or a messy technical question — and shaping it into something structured, legible, and genuinely usable.',
    },
    {
      word: 'questions',
      note: 'Before reaching for a framework or a model, I want to understand what is actually broken, what assumptions are hiding in the brief, and whether a simpler system would serve people better.',
    },
    {
      word: 'notices',
      note: 'The details matter to me: how typography holds a page together, why an interaction feels effortless or awkward, and how visual restraint gives technical work room to breathe.',
    },
    {
      word: 'composes',
      note: 'I do not treat engineering and visual direction as separate rooms. Software has pacing, hierarchy, and voice — much like an edited publication.',
    },
  ],
};

export interface WorkItem {
  number: string;
  title: string;
  titleItalic?: string;
  category: string;
  year: string;
  status: string;
  summary: string;
  stack: string[];
  plate: 'lav' | 'butter' | 'blush';
  ratio: string;
  isPlaceholder?: boolean;
}

export const WORK: WorkItem[] = [
  {
    number: 'N°01',
    title: 'ORAYA',
    category: 'Artificial Intelligence',
    year: '2026',
    status: 'Alive',
    summary:
      'An AI-driven project built to bring clarity and structure to a complex user workflow.',
    stack: ['Python', 'React', 'AI / LLM pipeline', '[Add exact stack]'],
    plate: 'lav',
    ratio: '4 / 5',
  },
  {
    number: 'N°02',
    title: 'JurisAI',
    category: 'Artificial Intelligence',
    year: '2026',
    status: 'Alive',
    summary:
      'An AI-assisted legal intelligence tool exploring clearer navigation of legal documents and workflows.',
    stack: ['AI / NLP', 'Python', 'Web interface', '[Add exact stack]'],
    plate: 'butter',
    ratio: '16 / 11',
  },
  {
    number: 'N°03',
    title: 'Next',
    titleItalic: 'specimen',
    category: '[Add category]',
    year: '[Year]',
    status: 'Reserved',
    summary: '[Reserved for a machine learning model, dataset pipeline, hackathon build or web project.]',
    stack: ['[Add stack]'],
    plate: 'blush',
    ratio: '1 / 1',
    isPlaceholder: true,
  },
];

export const BEYOND = {
  title: 'Beyond',
  titleItalic: 'the screen',
  lede:
    'Who I am outside of code editors — travel, debating rooms, late-night hackathons, and the quiet discoveries that shape how I see the world.',
  chapters: [
    {
      id: 'travel',
      index: '01',
      stamp: 'On the road',
      title: 'Travel & places',
      caption:
        'Quiet streets, unfamiliar transit maps, and noticing how cities arrange light and signage.',
      photoLabel: '[Add travel photograph]',
      tone: 'lav',
    },
    {
      id: 'mun',
      index: '02',
      stamp: 'At the podium',
      title: 'MUN & debating',
      caption:
        'Thinking on your feet, listening closely for the hinge of an argument, and building consensus under pressure.',
      photoLabel: '[Add MUN / debate photograph]',
      tone: 'blush',
    },
    {
      id: 'hackathons',
      index: '03',
      stamp: 'Late hours',
      title: 'Hackathons & competitions',
      caption:
        'Whiteboards full of arrows, half-cold coffee, and the peculiar focus of shipping an idea before sunrise.',
      photoLabel: '[Add hackathon / team photograph]',
      tone: 'butter',
    },
    {
      id: 'discoveries',
      index: '04',
      stamp: 'Off the clock',
      title: 'Discoveries & interests',
      caption:
        'Books with folded corners, visual notebooks, music loops, and small curiosities collected outside of code.',
      photoLabel: '[Add personal discovery photograph]',
      tone: 'blush',
    },
  ],
};

export const CLOSING = {
  title: 'Say',
  titleItalic: 'hello.',
  invitation:
    'If something here made you curious — a project, an idea, a question about how any of it was made — write to me.',
  resumeNote: '[PDF to be supplied]',
};
