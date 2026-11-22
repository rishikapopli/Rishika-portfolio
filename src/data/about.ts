/*
 * ABOUT — all copy lives here.
 *
 * • Anything in [square brackets] is a placeholder: replace it, or delete the line.
 * • The story below is a DRAFT in a plausible voice. Rewrite it in your own words.
 *   It deliberately contains no dates, marks or personal facts, so nothing false can slip through.
 * • Photos: put a file in /public/images/about/ and set `src`. While `src` is empty a labelled placeholder shows.
 */
import { RECORDS_DATA } from '../pages/oddments/records-data';

export const OPENING = {
  label: 'About — a self-portrait',
  intro:
    'Computer science student specialising in AI. Someone who builds things, explores ideas, and cares about the creative experience behind technology.',
  portrait: {
    src: '/images/portrait-800w.webp',
    srcSet: '/images/portrait-400w.webp 400w, /images/portrait-800w.webp 800w, /images/portrait-1200w.webp 1200w',
    alt: 'Portrait of Rishika Popli',
    caption: 'Fig. 01 — [Add a caption: where / when this was taken]',
  },
};

export const STORY = {
  label: 'In my own words',
  pullQuote:
    'Clarity is a form of care — in code architecture, in how an AI system explains itself, and in the whitespace around a headline.',
  chapters: [
    {
      tag: 'I. On curiosity',
      text: [
        'I want to know how things work. Not just that a button does something, but why it does that and what happens underneath when I press it. Curiosity is less a trait for me than a default setting.',
        'It makes me a slow person to hurry and a good person to have around when something is confusing.',
      ],
    },
    {
      tag: 'II. On learning',
      text: [
        'I learn by building a small, slightly wrong version of something and then fixing it until it is right. I read the documentation after I have been confused, not before. I would rather understand one thing properly than know the names of ten.',
      ],
    },
    {
      tag: 'III. On seeing',
      text: [
        'I notice details: the spacing of a headline, how an interface settles after you tap it, how a photograph has been cropped. To me engineering and design are the same discipline wearing different clothes, and the best work has both.',
      ],
    },
  ],
};

export const ACADEMIC = {
  label: 'The academic chapter',
  institution: 'UPES',
  programme: 'B.Tech Computer Science Engineering with Artificial Intelligence',
  year: '[Add current year, e.g. 2nd year]',
  semester: '[Add current semester]',
  cgpa: '[ CGPA ]', // replace with e.g. '8.9'
  cgpaNote: '[Add scale, e.g. out of 10 · as of semester N]',
  schools: [
    { level: 'Class XII', school: '[Add school name]', board: '[Add board]', year: '[Add year]', result: '[Add result]' },
    { level: 'Class X', school: '[Add school name]', board: '[Add board]', year: '[Add year]', result: '[Add result]' },
  ],
  interests: ['Artificial intelligence', 'Web and product engineering', 'Visual design and typography'],
  achievements: '[Add verified academic achievements, or delete this line]',
};

export interface PhotoSlot {
  id: string;
  label: string;
  caption: string;
  note?: string; // handwritten-style annotation
  src?: string;
  ratio: number; // width / height
  w: string; // % of the collage width
  l: string;
  t: string;
  rot: string;
  z: number;
}

export const OUTSIDE = {
  label: 'Off the syllabus',
  title: 'The rest of me',
  lede: 'A few things that have nothing to do with a transcript.',
  photos: [
    { id: 'p1', label: 'Travel', caption: '[Add a place]', note: 'somewhere I keep going back to', ratio: 4 / 5, w: '38%', l: '0%', t: '4%', rot: '-3deg', z: 2 },
    { id: 'p2', label: 'Photography', caption: '[Add a photograph you made]', ratio: 5 / 4, w: '44%', l: '40%', t: '0%', rot: '2.5deg', z: 3 },
    { id: 'p3', label: 'Music', caption: '[Add a record sleeve or a gig]', note: 'on repeat', ratio: 1, w: '30%', l: '12%', t: '50%', rot: '2deg', z: 4 },
    { id: 'p4', label: 'Design', caption: '[Add a poster, a page, a detail]', ratio: 4 / 5, w: '32%', l: '46%', t: '44%', rot: '-2deg', z: 5 },
    { id: 'p5', label: 'Small things', caption: '[Add something small]', note: 'little details', ratio: 1, w: '22%', l: '76%', t: '30%', rot: '4deg', z: 1 },
  ] as PhotoSlot[],
  items: [
    { k: 'Music', v: [...new Set(RECORDS_DATA.map((r) => r.artist))].join(' · '), real: true, note: 'From my Afterhours archive.' },
    { k: 'Photography', v: '[What you like to photograph, and why]' },
    { k: 'Travelling', v: '[Places, or the way you like to travel]' },
    { k: 'Design', v: '[Designers, publications, posters, interfaces you admire]' },
    { k: 'Small curiosities', v: '[Things you collect, notice or can’t stop reading about]' },
  ],
};

export const CURRENTLY = {
  label: 'Currently',
  updated: '[Add the month you last updated this]',
  columns: [
    { h: 'Learning', items: ['[Add what you are learning]'] },
    { h: 'Exploring', items: ['[Add what you are exploring]'] },
    { h: 'Curious about', items: ['[Add what keeps pulling you in]'] },
    { h: 'Looking forward to', items: ['[Add something ahead of you]'] },
  ],
};

export const CLOSING = {
  statement: ['Still figuring things out.', 'Building along the way.'],
  note: '[Add a short, personal note: one or two sentences in your own voice.]',
  cta: { label: 'Read my résumé', to: '/resume' },
};
