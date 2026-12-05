/*
 * BEYOND — all copy lives here.
 * [Square brackets] are placeholders: replace them with your own facts, or delete the entry.
 * Nothing is invented: no result, award, club, role, committee, quotation or programme has been
 * written for you. To add a hackathon, community or photo frame, copy one object and edit it.
 * Photos: put the file in /public/images/beyond/ and set `src`, e.g. '/images/beyond/team.webp'.
 * While `src` is null, a clearly labelled printed stand-in is shown.
 */

export interface Photo { src: string | null; alt: string; label: string }
const shot = (label: string): Photo => ({ src: null, alt: label, label });

/** Accent names from the Beyond palette (see beyond.css). */
export type Tone = 'marigold' | 'coral' | 'cobalt' | 'sage' | 'lilac' | 'petal' | 'cherry';

export const BEYOND_CHAPTERS = [
  { id: 'bd-code', n: '01', title: 'Beyond the Code', short: 'The cover', tone: 'marigold' },
  { id: 'bd-hack', n: '02', title: 'The Hackathon Diaries', short: 'Diaries', tone: 'cobalt' },
  { id: 'bd-part', n: '03', title: 'Communities I’ve Been Part Of', short: 'Communities', tone: 'coral' },
  { id: 'bd-voices', n: '04', title: 'The Art of Speaking Up', short: 'Speaking up', tone: 'lilac' },
  { id: 'bd-cultures', n: '05', title: 'Across Cultures', short: 'Cultures', tone: 'sage' },
] as const;

export const OPENING = {
  kicker: 'A small magazine about life outside the syllabus',
  lede: 'This is where the rest of it goes: hackathons, communities, speaking up and crossing cultures.',
  // caption for the cover motif: a circle cut in four, one piece per feature
  figureApart: 'Fig. 1: four features, one circle',
};

/* ── 02 ─────────────────────────────────────────────── */
export interface Hackathon {
  id: string; event: string; organiser: string; year: string; project: string; role: string; team: string;
  contribution: string; moment: string; outcome: string; link: string; photos: Photo[];
  /** the award certificate for this event, if there is one */
  certificate?: { src: string; alt: string };
  /** the award and its prizes, set out as a highlight; separate prizes stay separate */
  recognition?: { title: string; prizes: { sum: string; of: string }[]; also?: string };
}
const hack = (i: number): Hackathon => ({
  id: `hack-${i}`,
  event: `[Hackathon ${i}]`,
  organiser: '[Organiser]',
  year: '[Year]',
  project: '[What you built]',
  role: '[Your role]',
  team: '[Team name or size]',
  contribution: '[Your contribution to the team]',
  moment: '[One moment you remember from it]',
  outcome: '[Result, if any]', // verified results only. Use '' to hide the stamp
  link: '[Project link, if any]',
  photos: [shot(`Hackathon ${i}: team`), shot(`Hackathon ${i}: build`)],
});
const certificate = (file: string, alt: string) => ({ src: `/images/certificates/${file}.webp`, alt });

/* The events, organisers, years, teams and results below are as printed on my certificates.
   What I built, my role and what I remember are still mine to write. */
export const HACKATHONS: Hackathon[] = [
  { ...hack(1), event: 'Agentic AI Hackathon 2026', organiser: 'Ulster University, UK', year: 'November 2026', team: 'Team Human-made, two members', outcome: 'Runner-Up', moment: 'A ₹5,000 cash prize and 2 months of ChatGPT Plus for finishing runner-up.', recognition: { title: 'Runner-up', prizes: [{ sum: '₹5,000', of: 'cash prize' }], also: '2 months of ChatGPT Plus' }, certificate: certificate('agentic-ai-2026-runner-up', 'Runner-Up certificate, Agentic AI Hackathon 2026') },
  { ...hack(2), event: 'Cyber AI Hackathon 2026', organiser: 'University of Derby, UK', year: 'October 2026', team: 'Team Human-made, four members', outcome: 'Innovation Award', moment: 'A ₹3,000 cash prize.', recognition: { title: 'Innovation Award', prizes: [{ sum: '₹3,000', of: 'cash prize' }] }, certificate: certificate('cyber-ai-2026-innovation-award', 'Innovation Award certificate, Cyber AI Hackathon 2026') },
  { ...hack(3), event: 'Sandbox 4.0', organiser: 'Chitkara Design School', year: 'April 2026', outcome: 'Runner Up and Social Media Star award', moment: 'A ₹15,000 runner-up prize, and a separate ₹2,000 social media prize.', recognition: { title: 'Runner-up and Social Media Star', prizes: [{ sum: '₹15,000', of: 'runner-up prize' }, { sum: '₹2,000', of: 'social media prize' }] }, certificate: certificate('sandbox-4-runner-up', 'Runner Up and Social Media Star certificate, Sandbox 4.0') },
];

/* ── 03 ─────────────────────────────────────────────── */
export interface Community {
  id: string; name: string; domain: string; role: string; years: string; tone: Tone;
  emblem: 'sun' | 'half' | 'arch' | 'fold';
  contributions: string; activities: string; events: string; reflection: string; photos: Photo[];
}
const community = (i: number, tone: Tone, emblem: Community['emblem']): Community => ({
  id: `community-${i}`, tone, emblem,
  name: `[Community ${i}]`,
  domain: '[What it is about]',
  role: '[Your role]',
  years: '[Years]',
  contributions: '[What you contributed]',
  activities: '[What you did week to week]',
  events: '[Events you ran or joined]',
  reflection: '[What it gave you, in your own words]',
  photos: [shot(`Community ${i} photograph`), shot(`Community ${i} event`)],
});
/** a community by name; what I did there is still to be written unless given below */
const named = (i: number, name: string, tone: Tone, emblem: Community['emblem']): Community => ({
  ...community(i, tone, emblem), name, photos: [shot(`${name} photograph`), shot(`${name} event`)],
});
export const COMMUNITIES: Community[] = [
  named(1, 'EvolveAI', 'coral', 'sun'),
  /* from my DebSoc core team contributions report */
  {
    ...named(2, 'DebSoc', 'sage', 'arch'),
    domain: 'The Debating Society, Chitkara University',
    role: 'Core team, public relations',
    contributions: 'Promotions and event support for Dastak, and calls and follow-ups for jerseys.',
    activities: 'Brainstorming and coordination with the core team, and encouraging members to take part in IIT Ropar MUN.',
    events: 'Dastak, the LOGOS workshop and Muntazaar 2.0 (sponsor search).',
  },
  named(3, 'IEEE', 'lilac', 'half'),
  named(4, 'iOS Club', 'marigold', 'fold'),
];

/* ── 04 ─────────────────────────────────────────────── */
export interface Voice {
  id: 'mun' | 'debating' | 'speaking'; kind: string;
  /** the large words on the stage: portfolio (MUN), motion (debating), a real line of yours (speaking) */
  headline: string; headLabel: string;
  sub: string; subLabel: string;
  event: string; year: string; role: string; outcome: string; note: string; photo: Photo;
}
const voice = (id: Voice['id'], kind: string, headLabel: string, headline: string, subLabel: string, sub: string): Voice => ({
  id, kind, headLabel, headline, subLabel, sub,
  event: '[Conference or event]',
  year: '[Year]',
  role: '[Your role]',
  outcome: '[Verified result, if any]',
  note: '[What you took away from it]',
  photo: shot(`${kind} photograph`),
});
export const VOICES: Voice[] = [
  voice('mun', 'Model United Nations', 'Portfolio', '[Country or portfolio]', 'Committee', '[Committee and agenda]'),
  voice('debating', 'Debating', 'Motion', '[A motion you argued]', 'Format and side', '[Format · side]'),
  /* from the DebSoc certificate of 29 April 2026 */
  {
    ...voice('speaking', 'Public speaking', 'In your words', '[A real line from one of your speeches]', 'Occasion', 'Finding Common Ground'),
    event: 'Group discussion competition, DebSoc, Chitkara University',
    year: '2026',
    role: 'Participant',
  },
];

/* ── 05 ─────────────────────────────────────────────── */
export const EXCHANGE = {
  programme: '[Programme name]',
  host: '[Host organisation]',
  place: '[City, Country]',
  dates: '[Dates]',
  frames: [
    { photo: shot('Exchange photograph 1'), caption: '[Caption: who, where, what was happening]' },
    { photo: shot('Exchange photograph 2'), caption: '[Caption for the second photograph]' },
    { photo: shot('Exchange photograph 3'), caption: '[Caption for the third photograph]' },
  ],
  postcard: '[A short note you would write home from this exchange]',
  exposure: '[Who and what you encountered]',
  interactions: '[Conversations or customs you remember]',
  collaboration: '[What you made or learned together]',
  reflection: '[How it changed the way you see things]',
};
