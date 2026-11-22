/*
 * Cover content + image manifest.
 *
 * REPLACING IMAGES
 * ────────────────
 * Every photograph and botanical on the cover is listed here. To swap one,
 * drop your file into /public/images/collage/ and change `src` (or keep the
 * same filename). `ratio` is the photo's width / height inside the Polaroid.
 *
 * The current photographs and pressed flowers are STAND-INS cut from the
 * art-direction reference. Replace the photographs with your own memories.
 */

export const NAV = [
  { label: 'About', to: '#about' },
  { label: 'Projects', to: '#projects' },
  { label: 'Beyond', to: '#beyond' },
  { label: 'Oddments', to: '/oddments' }, // a separate experience, not a chapter of the scroll
  { label: 'Resume', to: '#resume' },
  { label: 'Contact', to: '#contact' },
] as const;

/** Chapters of the continuous portfolio, in reading order (anchors). */
export const CHAPTERS = [
  { id: 'projects', n: '03', title: 'Projects', note: 'Selected projects and detailed showcases' },
  { id: 'beyond', n: '04', title: 'Beyond', note: 'Hackathons, communities and experiences' },
  { id: 'resume', n: '05', title: 'Resume', note: 'Education, skills and experience' },
  { id: 'contact', n: '06', title: 'Contact', note: 'A closing note, and how to reach me' },
] as const;

export const COVER_COPY = {
  descriptor: ['Computer science student', 'who builds products and', 'experiments with AI.'],
  note: 'Curious about how machines learn, and about how software should feel.',
  coverlines: [
    { label: 'The things I’ve built', to: '/projects' },
    { label: 'A drawer of oddments', to: '/oddments' },
    { label: 'Beyond the screen', to: '/beyond' },
  ],
  footerCue: 'Turn the page',
  footerRight: 'Portfolio · Computer science & AI',
};

export const STATEMENT = {
  label: 'In brief',
  text: 'I study computer science and I am most at home where intelligent systems meet deliberate visual storytelling. Good engineering rarely needs to shout; it shows up in clean models, calm interfaces and decisions you can explain.',
  emphasis: ['intelligent', 'systems', 'visual', 'storytelling.'],
  cta: { label: 'More about me', to: '#about' },
};

export interface CollagePhoto {
  id: 'sunset' | 'book' | 'window' | 'sea';
  src: string;
  alt: string;
  ratio: number;
  /** desktop placement, % of the collage box */
  l: string;
  t: string;
  w: string;
  rotate: string;
  z: number;
  /** pointer-depth multiplier */
  depth: number;
  tapes?: ('tl' | 'tr' | 'br')[];
  tapeTone?: 'lavender' | 'butter';
  clip?: boolean;
}

export const COLLAGE: CollagePhoto[] = [
  {
    id: 'sunset', src: '/images/collage/photo-sunset.webp',
    alt: 'Dusk sky in lilac and apricot, a pine silhouetted against it',
    ratio: 696 / 560, l: '5%', t: '1%', w: '66%', rotate: '-5.5deg', z: 1, depth: 0.5, tapes: ['tl'],
  },
  {
    id: 'book', src: '/images/collage/photo-book.webp',
    alt: 'Shadow of flowers falling across the pages of an open book',
    ratio: 660 / 880, l: '51%', t: '24.5%', w: '49%', rotate: '13deg', z: 3, depth: 1, clip: true,
  },
  {
    id: 'window', src: '/images/collage/photo-window.webp',
    alt: 'An arched shuttered window wrapped in purple bougainvillea',
    ratio: 740 / 690, l: '-1%', t: '40%', w: '56%', rotate: '-6.5deg', z: 2, depth: 0.7,
  },
  {
    id: 'sea', src: '/images/collage/photo-sea.webp',
    alt: 'Waves rolling in under a pink and lavender evening sky',
    ratio: 640 / 700, l: '33%', t: '65%', w: '53%', rotate: '9deg', z: 4, depth: 1.2,
    tapes: ['tr', 'br'], tapeTone: 'butter',
  },
];

export interface BotanicalSpec {
  id: string;
  src: string;
  /** position relative to the masthead stage (%) */
  l: string;
  t: string;
  w: string;
  z: number;
  rotate: string;
  sway: string;
  dur: string;
  delay: string;
  /** the pressed purple flower: rotates, floats, reacts to hover */
  signature?: boolean;
}

export const BOTANICALS: BotanicalSpec[] = [
  { id: 'lavender', src: '/images/collage/flower-lavender.webp', l: '81.8%', t: '60.5%', w: '14%', z: 6, rotate: '8deg', sway: '0deg', dur: '0s', delay: '0s', signature: true },
  { id: 'sprig', src: '/images/collage/flower-sprig.webp', l: '-9.5%', t: '126%', w: '18%', z: 5, rotate: '0deg', sway: '1.4deg', dur: '13s', delay: '-6s' },
  { id: 'hydrangea', src: '/images/collage/flower-hydrangea.webp', l: '2.5%', t: '142%', w: '12.5%', z: 7, rotate: '6deg', sway: '1.2deg', dur: '12s', delay: '-2s' },
  { id: 'daisy', src: '/images/collage/flower-daisy.webp', l: '-7%', t: '108%', w: '12%', z: 6, rotate: '-4deg', sway: '2.2deg', dur: '9s', delay: '-3s' },
];
