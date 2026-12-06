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

import { ABOUT } from './about';

/** what the cover hands over to: the chapter that follows it */
export const COVER_BRIDGE = { label: '', line: 'The person behind the pixels.' };

export const NAV = [
  { label: 'Home', to: '#home' }, // the cover
  { label: 'Projects', to: '#projects' },
  { label: 'About', to: '#about' },
  { label: 'Skills', to: '#skills' },
  { label: 'Beyond', to: '#beyond' },
  { label: 'Oddments', to: '/oddments' }, // a separate experience, not a chapter of the scroll
  { label: 'Resume', to: '#resume' },
  { label: 'Contact', to: '#contact' },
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

/**
 * What is tucked behind the cover's clickable objects. Every sentence comes from
 * data/about.ts, so editing it there updates the notes too.
 */
export interface CoverNote {
  /** the caption on the front of the print */
  title: string;
  text: string;
  /** a link off the back of the print, when there is somewhere to send the reader */
  cta?: { label: string; section: string };
  /** the back says only that the write-up is still to come */
  soon?: boolean;
}

const word = (i: number): CoverNote => ({
  title: ABOUT.personality.words[i].k,
  text: 'Write-up coming soon.',
  soon: true,
});

export const COVER_NOTES: Record<'window' | 'book' | 'sea' | 'sunset' | 'lavender', CoverNote> = {
  window: word(0),
  book: word(1),
  sea: word(2),
  sunset: word(3),
  lavender: { title: 'A thought I keep.', text: '“Collect moments, ideas and experiences. The rest is just stuff.”' },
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
    id: 'sunset', src: '/images/landing/33.webp',
    alt: 'Rishika in a pink floral dress beside blue hydrangeas on a quiet street in Japan',
    ratio: 3 / 4, l: '4%', t: '1%', w: '48%', rotate: '-5.5deg', z: 1, depth: 0.5, tapes: ['tl'],
  },
  {
    id: 'book', src: '/images/landing/22.webp',
    alt: 'Rishika taking a mirror selfie, standing in a floor of shifting rainbow light',
    ratio: 3 / 4, l: '49%', t: '17%', w: '48%', rotate: '9deg', z: 3, depth: 1, clip: true,
  },
  {
    id: 'window', src: '/images/landing/builds.webp',
    alt: 'Rishika taking a mirror selfie at night in a glass panel, with palm trees and string lights behind her',
    ratio: 3 / 4, l: '0%', t: '40%', w: '48%', rotate: '-6.5deg', z: 2, depth: 0.7,
  },
  {
    id: 'sea', src: '/images/landing/11.webp',
    alt: 'Rishika standing in the shallows, seen from behind, watching an orange sunset over the sea',
    ratio: 3 / 4, l: '45%', t: '58%', w: '49%', rotate: '-4deg', z: 4, depth: 1.2,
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
  /** handwritten annotation shown on hover */
  note: string;
  /** how far it travels with the pointer, in px */
  depth: number;
}

export const BOTANICALS: BotanicalSpec[] = [
  { id: 'lavender', src: '/images/collage/flower-lavender.webp', l: '81.8%', t: '60.5%', w: '14%', z: 6, rotate: '8deg', sway: '0deg', dur: '0s', delay: '0s', signature: true, note: 'there’s a note here', depth: 17 },
  { id: 'sprig', src: '/images/collage/flower-sprig.webp', l: '-9.5%', t: '126%', w: '18%', z: 5, rotate: '0deg', sway: '1.4deg', dur: '13s', delay: '-6s', note: '', depth: -10 },
  { id: 'hydrangea', src: '/images/collage/flower-hydrangea.webp', l: '2.5%', t: '142%', w: '12.5%', z: 7, rotate: '6deg', sway: '1.2deg', dur: '12s', delay: '-2s', note: '', depth: 24 },
  { id: 'daisy', src: '/images/collage/flower-daisy.webp', l: '-7%', t: '108%', w: '12%', z: 6, rotate: '-4deg', sway: '2.2deg', dur: '9s', delay: '-3s', note: '', depth: -18 },
];
